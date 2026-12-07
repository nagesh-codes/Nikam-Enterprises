package com.nikamenterprises.controller;

import com.nikamenterprises.entity.Product;
import com.nikamenterprises.entity.User;
import com.nikamenterprises.entity.WishlistItem;
import com.nikamenterprises.exception.ApiException;
import com.nikamenterprises.repository.ProductRepository;
import com.nikamenterprises.repository.WishlistItemRepository;
import com.nikamenterprises.service.AuthService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistItemRepository wishlistItemRepository;
    private final ProductRepository productRepository;
    private final AuthService authService;

    public WishlistController(WishlistItemRepository wishlistItemRepository,
                              ProductRepository productRepository,
                              AuthService authService) {
        this.wishlistItemRepository = wishlistItemRepository;
        this.productRepository = productRepository;
        this.authService = authService;
    }

    @GetMapping
    public List<WishlistItem> getWishlist(@AuthenticationPrincipal UserDetails userDetails) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        return wishlistItemRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
    }

    @PostMapping("/{productId}")
    public List<WishlistItem> add(@AuthenticationPrincipal UserDetails userDetails,
                                  @PathVariable Long productId) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        if (wishlistItemRepository.findByUserIdAndProductId(user.getId(), productId).isEmpty()) {
            Product product = productRepository.findById(productId)
                    .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product not found"));
            wishlistItemRepository.save(new WishlistItem(user, product));
        }
        return wishlistItemRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
    }

    @DeleteMapping("/{productId}")
    @Transactional
    public List<WishlistItem> remove(@AuthenticationPrincipal UserDetails userDetails,
                                     @PathVariable Long productId) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        wishlistItemRepository.deleteByUserIdAndProductId(user.getId(), productId);
        return wishlistItemRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
    }
}
