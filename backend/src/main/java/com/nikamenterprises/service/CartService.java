package com.nikamenterprises.service;

import com.nikamenterprises.dto.CartItemRequest;
import com.nikamenterprises.entity.CartItem;
import com.nikamenterprises.entity.Product;
import com.nikamenterprises.entity.User;
import com.nikamenterprises.exception.ApiException;
import com.nikamenterprises.repository.CartItemRepository;
import com.nikamenterprises.repository.ProductRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CartService {

    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;

    public CartService(CartItemRepository cartItemRepository, ProductRepository productRepository) {
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
    }

    public List<CartItem> getUserCart(User user) {
        return cartItemRepository.findByUserIdOrderByIdAsc(user.getId());
    }

    @Transactional
    public List<CartItem> addToCart(User user, CartItemRequest request) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product not found"));
        if (product.getStock() <= 0) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Product is currently out of stock");
        }

        CartItem item = cartItemRepository.findByUserIdAndProductId(user.getId(), product.getId())
                .orElse(new CartItem(user, product, 0));
        int newQty = Math.min(product.getStock(), item.getQuantity() + request.getQuantity());
        item.setQuantity(Math.max(1, newQty));
        cartItemRepository.save(item);
        return getUserCart(user);
    }

    @Transactional
    public List<CartItem> updateQuantity(User user, Long itemId, int quantity) {
        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Cart item not found"));
        if (!item.getUser().getId().equals(user.getId())) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Not allowed to modify this cart item");
        }
        if (quantity <= 0) {
            cartItemRepository.delete(item);
        } else {
            item.setQuantity(Math.min(item.getProduct().getStock(), quantity));
            cartItemRepository.save(item);
        }
        return getUserCart(user);
    }

    @Transactional
    public List<CartItem> removeItem(User user, Long itemId) {
        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Cart item not found"));
        if (!item.getUser().getId().equals(user.getId())) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Not allowed to remove this cart item");
        }
        cartItemRepository.delete(item);
        return getUserCart(user);
    }

    @Transactional
    public List<CartItem> mergeCart(User user, List<CartItemRequest> items) {
        for (CartItemRequest req : items) {
            if (req.getProductId() != null && req.getQuantity() != null && req.getQuantity() > 0) {
                productRepository.findById(req.getProductId()).ifPresent(product -> {
                    if (product.getStock() > 0) {
                        CartItem existing = cartItemRepository.findByUserIdAndProductId(user.getId(), product.getId())
                                .orElse(new CartItem(user, product, 0));
                        existing.setQuantity(Math.min(product.getStock(), existing.getQuantity() + req.getQuantity()));
                        cartItemRepository.save(existing);
                    }
                });
            }
        }
        return getUserCart(user);
    }

    @Transactional
    public void clearCart(User user) {
        cartItemRepository.deleteByUserId(user.getId());
    }
}
