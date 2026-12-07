package com.nikamenterprises.controller;

import com.nikamenterprises.dto.CartItemRequest;
import com.nikamenterprises.entity.CartItem;
import com.nikamenterprises.entity.User;
import com.nikamenterprises.service.AuthService;
import com.nikamenterprises.service.CartService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;
    private final AuthService authService;

    public CartController(CartService cartService, AuthService authService) {
        this.cartService = cartService;
        this.authService = authService;
    }

    @GetMapping
    public List<CartItem> getCart(@AuthenticationPrincipal UserDetails userDetails) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        return cartService.getUserCart(user);
    }

    @PostMapping
    public List<CartItem> addToCart(@AuthenticationPrincipal UserDetails userDetails,
                                    @Valid @RequestBody CartItemRequest request) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        return cartService.addToCart(user, request);
    }

    @PutMapping("/{itemId}")
    public List<CartItem> updateQuantity(@AuthenticationPrincipal UserDetails userDetails,
                                         @PathVariable Long itemId,
                                         @RequestBody Map<String, Integer> body) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        int quantity = body.getOrDefault("quantity", 1);
        return cartService.updateQuantity(user, itemId, quantity);
    }

    @DeleteMapping("/{itemId}")
    public List<CartItem> removeItem(@AuthenticationPrincipal UserDetails userDetails,
                                     @PathVariable Long itemId) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        return cartService.removeItem(user, itemId);
    }

    @PostMapping("/merge")
    public List<CartItem> merge(@AuthenticationPrincipal UserDetails userDetails,
                                @RequestBody List<CartItemRequest> items) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        return cartService.mergeCart(user, items);
    }

    @DeleteMapping("/clear")
    public ResponseEntity<Void> clear(@AuthenticationPrincipal UserDetails userDetails) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        cartService.clearCart(user);
        return ResponseEntity.noContent().build();
    }
}
