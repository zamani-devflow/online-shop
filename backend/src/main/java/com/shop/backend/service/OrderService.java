package com.shop.backend.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.shop.backend.dto.OrderRequest;
import com.shop.backend.entity.DiscountCode;
import com.shop.backend.entity.Order;
import com.shop.backend.entity.OrderItem;
import com.shop.backend.entity.Product;
import com.shop.backend.entity.User;
import com.shop.backend.repository.DiscountCodeRepository;
import com.shop.backend.repository.OrderRepository;
import com.shop.backend.repository.ProductRepository;
import com.shop.backend.repository.UserRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final DiscountCodeRepository discountCodeRepository; // neu

    public OrderService(OrderRepository orderRepository,
                        ProductRepository productRepository,
                        UserRepository userRepository,
                        DiscountCodeRepository discountCodeRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.discountCodeRepository = discountCodeRepository;
    }

    @Transactional
    public Order createOrder(String userEmail, OrderRequest request) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Order order = new Order();
        order.setUser(user);
        order.setShippingAddress(request.getShippingAddress());

        double total = 0.0;
        for (OrderRequest.OrderItemDto itemDto : request.getItems()) {
            Product product = productRepository.findById(itemDto.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            // Optional: Lagerbestand prüfen und reduzieren
            if (product.getStock() < itemDto.getQuantity()) {
                throw new RuntimeException("Not enough stock for product: " + product.getName());
            }
            product.setStock(product.getStock() - itemDto.getQuantity());
            productRepository.save(product);

            OrderItem orderItem = new OrderItem();
            orderItem.setProduct(product);
            orderItem.setQuantity(itemDto.getQuantity());
            orderItem.setPriceAtOrder(product.getPrice());
            orderItem.setOrder(order);
            order.getItems().add(orderItem);
            total += product.getPrice() * itemDto.getQuantity();
        }
        order.setTotalAmount(total);

        double discount = 0.0;
        String code = request.getDiscountCode();
        if (code != null && !code.isBlank()) {
            DiscountCode discountCode = discountCodeRepository.findByCode(code).orElse(null);
            if (discountCode != null && isDiscountCodeValid(discountCode, user)) {
                discount = total * discountCode.getPercentage() / 100.0;
            } else {
                throw new RuntimeException("Invalid or expired discount code");
            }
        } else {
            // Geburtstagsrabatt (10%)
            if (user.getBirthDate() != null) {
                LocalDate today = LocalDate.now();
                LocalDate birth = user.getBirthDate();
                if (birth.getMonth() == today.getMonth() && birth.getDayOfMonth() == today.getDayOfMonth()) {
                    discount = total * 0.10;
                }
            }
        }

        order.setDiscountAmount(discount);
        order.setFinalAmount(total - discount);
        order.setStatus("PENDING");
        return orderRepository.save(order);
    }

    public List<Order> getUserOrders(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return orderRepository.findByUserOrderByOrderDateDesc(user);
    }

    private boolean isDiscountCodeValid(DiscountCode code, User user) {
        LocalDate now = LocalDate.now();
        if (code.getValidFrom() != null && now.isBefore(code.getValidFrom())) return false;
        if (code.getValidUntil() != null && now.isAfter(code.getValidUntil())) return false;
        if (code.getUser() != null && !code.getUser().getId().equals(user.getId())) return false;
        return true;
    }
}