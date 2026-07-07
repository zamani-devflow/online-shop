package com.shop.backend.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.shop.backend.entity.DiscountCode;
import com.shop.backend.entity.Order;
import com.shop.backend.entity.Product;
import com.shop.backend.repository.DiscountCodeRepository;
import com.shop.backend.repository.OrderRepository;
import com.shop.backend.repository.ProductRepository;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasAuthority('ADMIN')")
public class AdminController {

    private final ProductRepository productRepository;
    private final DiscountCodeRepository discountCodeRepository;
    private final OrderRepository orderRepository;

    public AdminController(ProductRepository productRepository,
                           DiscountCodeRepository discountCodeRepository,
                           OrderRepository orderRepository) {
                            
        this.productRepository = productRepository;
        this.discountCodeRepository = discountCodeRepository;
        this.orderRepository = orderRepository;
    }

    // --- Produkt CRUD ---
    @GetMapping("/orders")
    public List<Order> getAllOrders() {
    return orderRepository.findAll();
}
    @GetMapping("/products")
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @PostMapping("/products")
    public Product createProduct(@RequestBody Product product) {
        return productRepository.save(product);
    }

    @PutMapping("/products/{id}")
    public Product updateProduct(@PathVariable Long id, @RequestBody Product product) {
        Product existing = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        existing.setName(product.getName());
        existing.setPrice(product.getPrice());
        existing.setStock(product.getStock());
        // existing.setImageUrl(product.getImageUrl()); // falls Bild-URL vorhanden
        return productRepository.save(existing);
    }

    @DeleteMapping("/products/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
        productRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // --- Rabattcode CRUD ---
    @GetMapping("/discount-codes")
    public List<DiscountCode> getAllDiscountCodes() {
        return discountCodeRepository.findAll();
    }

    @PostMapping("/discount-codes")
    public DiscountCode createDiscountCode(@RequestBody DiscountCode discountCode) {
        return discountCodeRepository.save(discountCode);
    }

    @DeleteMapping("/discount-codes/{id}")
    public ResponseEntity<?> deleteDiscountCode(@PathVariable Long id) {
        discountCodeRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}