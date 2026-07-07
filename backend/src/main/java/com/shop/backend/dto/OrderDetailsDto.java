package com.shop.backend.dto;

import java.time.LocalDateTime;
import java.util.List;

public class OrderDetailsDto {
    private Long id;
    private LocalDateTime orderDate;
    private double totalAmount;
    private double discountAmount;
    private double finalAmount;
    private String status;
    private String shippingAddress;
    private List<OrderItemDto> items;

    public OrderDetailsDto(Long id, LocalDateTime orderDate, double totalAmount, double discountAmount, double finalAmount, String status, String shippingAddress, List<OrderItemDto> items) {
        this.id = id;
        this.orderDate = orderDate;
        this.totalAmount = totalAmount;
        this.discountAmount = discountAmount;
        this.finalAmount = finalAmount;
        this.status = status;
        this.shippingAddress = shippingAddress;
        this.items = items;
    }

    // Getter und Setter (notwendig für JSON-Serialisierung)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public LocalDateTime getOrderDate() { return orderDate; }
    public void setOrderDate(LocalDateTime orderDate) { this.orderDate = orderDate; }
    public double getTotalAmount() { return totalAmount; }
    public void setTotalAmount(double totalAmount) { this.totalAmount = totalAmount; }
    public double getDiscountAmount() { return discountAmount; }
    public void setDiscountAmount(double discountAmount) { this.discountAmount = discountAmount; }
    public double getFinalAmount() { return finalAmount; }
    public void setFinalAmount(double finalAmount) { this.finalAmount = finalAmount; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getShippingAddress() { return shippingAddress; }
    public void setShippingAddress(String shippingAddress) { this.shippingAddress = shippingAddress; }
    public List<OrderItemDto> getItems() { return items; }
    public void setItems(List<OrderItemDto> items) { this.items = items; }

    // Innere Klasse für die Artikel
    public static class OrderItemDto {
        private String productName;
        private int quantity;
        private double priceAtOrder;

        public OrderItemDto(String productName, int quantity, double priceAtOrder) {
            this.productName = productName;
            this.quantity = quantity;
            this.priceAtOrder = priceAtOrder;
        }

        public String getProductName() { return productName; }
        public void setProductName(String productName) { this.productName = productName; }
        public int getQuantity() { return quantity; }
        public void setQuantity(int quantity) { this.quantity = quantity; }
        public double getPriceAtOrder() { return priceAtOrder; }
        public void setPriceAtOrder(double priceAtOrder) { this.priceAtOrder = priceAtOrder; }
    }
}