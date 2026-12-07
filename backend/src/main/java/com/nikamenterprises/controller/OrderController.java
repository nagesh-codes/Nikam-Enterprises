package com.nikamenterprises.controller;

import com.nikamenterprises.dto.OrderRequest;
import com.nikamenterprises.entity.Order;
import com.nikamenterprises.entity.User;
import com.nikamenterprises.service.AuthService;
import com.nikamenterprises.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;
    private final AuthService authService;

    public OrderController(OrderService orderService, AuthService authService) {
        this.orderService = orderService;
        this.authService = authService;
    }

    @PostMapping
    public ResponseEntity<Order> placeOrder(@AuthenticationPrincipal UserDetails userDetails,
                                            @Valid @RequestBody OrderRequest request) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        return ResponseEntity.status(HttpStatus.CREATED).body(orderService.placeOrder(user, request));
    }

    @GetMapping("/my")
    public List<Order> myOrders(@AuthenticationPrincipal UserDetails userDetails) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        return orderService.getUserOrders(user);
    }

    @GetMapping("/{id}")
    public Order getOrder(@AuthenticationPrincipal UserDetails userDetails, @PathVariable Long id) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        return orderService.getOrderById(user, id);
    }

    @PutMapping("/{id}/cancel")
    public Order cancelOrder(@AuthenticationPrincipal UserDetails userDetails, @PathVariable Long id) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        return orderService.cancelOrder(user, id);
    }
}
