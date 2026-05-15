package com.shop.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.shop.backend.entity.Order;
import com.shop.backend.entity.User;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserOrderByOrderDateDesc(User user);
}