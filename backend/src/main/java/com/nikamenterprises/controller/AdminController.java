package com.nikamenterprises.controller;

import com.nikamenterprises.entity.ContactMessage;
import com.nikamenterprises.entity.Order;
import com.nikamenterprises.entity.OrderStatus;
import com.nikamenterprises.repository.ContactMessageRepository;
import com.nikamenterprises.repository.OrderRepository;
import com.nikamenterprises.repository.ProductRepository;
import com.nikamenterprises.repository.UserRepository;
import com.nikamenterprises.service.OrderService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final OrderService orderService;
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final ContactMessageRepository contactMessageRepository;

    public AdminController(OrderService orderService,
                           OrderRepository orderRepository,
                           ProductRepository productRepository,
                           UserRepository userRepository,
                           ContactMessageRepository contactMessageRepository) {
        this.orderService = orderService;
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.contactMessageRepository = contactMessageRepository;
    }

    @GetMapping("/stats")
    public Map<String, Object> stats() {
        List<Order> orders = orderRepository.findAll();
        BigDecimal totalRevenue = orders.stream()
                .filter(o -> o.getStatus() != OrderStatus.CANCELLED)
                .map(Order::getFinalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long lowStockCount = productRepository.findAll().stream()
                .filter(p -> p.getStock() <= 5)
                .count();

        return Map.of(
                "totalRevenue", totalRevenue,
                "totalOrders", orders.size(),
                "totalProducts", productRepository.count(),
                "totalUsers", userRepository.count(),
                "lowStockProducts", lowStockCount
        );
    }

    @GetMapping("/orders")
    public List<Order> allOrders() {
        return orderService.getAllOrders();
    }

    @PutMapping("/orders/{id}/status")
    public Order updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        OrderStatus status = OrderStatus.valueOf(body.get("status").toUpperCase());
        return orderService.updateOrderStatus(id, status);
    }

    @GetMapping("/messages")
    public List<ContactMessage> allMessages() {
        return contactMessageRepository.findAllByOrderByCreatedAtDesc();
    }
}
