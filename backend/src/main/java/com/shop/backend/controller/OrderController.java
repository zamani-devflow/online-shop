package com.shop.backend.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.shop.backend.dto.OrderDetailsDto;
import com.shop.backend.dto.OrderRequest;
import com.shop.backend.entity.Order;
import com.shop.backend.repository.OrderRepository;
import com.shop.backend.service.OrderService;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;
    private final OrderRepository orderRepository;

    public OrderController(OrderService orderService, OrderRepository orderRepository) {
        this.orderService = orderService;
        this.orderRepository = orderRepository;
    }

    @PostMapping
    public ResponseEntity<Order> createOrder(@AuthenticationPrincipal UserDetails userDetails,
                                             @RequestBody OrderRequest request) {
        Order order = orderService.createOrder(userDetails.getUsername(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(order);
    }

    @GetMapping
    public ResponseEntity<List<Order>> getUserOrders(@AuthenticationPrincipal UserDetails userDetails) {
        List<Order> orders = orderService.getUserOrders(userDetails.getUsername());
        return ResponseEntity.ok(orders);
    }

    @PostMapping("/{orderId}/simulate-payment")
    public ResponseEntity<Order> simulatePayment(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus("PAID");
        orderRepository.save(order);
        return ResponseEntity.ok(order);
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<OrderDetailsDto> getOrderDetails(@PathVariable Long orderId,
                                                           @AuthenticationPrincipal UserDetails userDetails) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        // Sicherheitscheck: Bestellung muss dem aktuellen Benutzer gehören
        if (!order.getUser().getEmail().equals(userDetails.getUsername())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        List<OrderDetailsDto.OrderItemDto> itemDtos = order.getItems().stream()
                .map(item -> new OrderDetailsDto.OrderItemDto(
                        item.getProduct().getName(),
                        item.getQuantity(),
                        item.getPriceAtOrder()))
                .collect(Collectors.toList());
        OrderDetailsDto dto = new OrderDetailsDto(
                order.getId(),
                order.getOrderDate(),
                order.getTotalAmount(),
                order.getDiscountAmount(),
                order.getFinalAmount(),
                order.getStatus(),
                order.getShippingAddress(),
                itemDtos
        );
        return ResponseEntity.ok(dto);
    }
}