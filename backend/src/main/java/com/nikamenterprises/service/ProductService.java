package com.nikamenterprises.service;

import com.nikamenterprises.dto.ProductRequest;
import com.nikamenterprises.dto.ReviewRequest;
import com.nikamenterprises.entity.Category;
import com.nikamenterprises.entity.Product;
import com.nikamenterprises.entity.Review;
import com.nikamenterprises.entity.User;
import com.nikamenterprises.exception.ApiException;
import com.nikamenterprises.repository.CategoryRepository;
import com.nikamenterprises.repository.ProductRepository;
import com.nikamenterprises.repository.ReviewRepository;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ReviewRepository reviewRepository;

    public ProductService(ProductRepository productRepository,
                          CategoryRepository categoryRepository,
                          ReviewRepository reviewRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.reviewRepository = reviewRepository;
    }

    public Page<Product> getProducts(String category,
                                     String brand,
                                     Boolean featured,
                                     BigDecimal minPrice,
                                     BigDecimal maxPrice,
                                     String search,
                                     String sortBy,
                                     int page,
                                     int size) {
        Sort sort = switch (sortBy == null ? "featured" : sortBy) {
            case "price_asc" -> Sort.by(Sort.Direction.ASC, "price");
            case "price_desc" -> Sort.by(Sort.Direction.DESC, "price");
            case "rating" -> Sort.by(Sort.Direction.DESC, "rating");
            case "newest" -> Sort.by(Sort.Direction.DESC, "createdAt");
            default -> Sort.by(Sort.Direction.DESC, "featured").and(Sort.by(Sort.Direction.DESC, "id"));
        };
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.min(50, Math.max(1, size)), sort);

        String normalizedCategory = (category == null || category.isBlank() || category.equalsIgnoreCase("all")) ? null : category.trim();
        String normalizedBrand = (brand == null || brand.isBlank() || brand.equalsIgnoreCase("all")) ? null : brand.trim();
        String normalizedSearch = (search == null || search.isBlank()) ? null : search.trim();

        Specification<Product> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (normalizedCategory != null) {
                predicates.add(cb.equal(cb.lower(root.get("category").get("slug")), normalizedCategory.toLowerCase(Locale.ROOT)));
            }
            if (normalizedBrand != null) {
                predicates.add(cb.equal(cb.lower(root.get("brand")), normalizedBrand.toLowerCase(Locale.ROOT)));
            }
            if (featured != null) {
                predicates.add(cb.equal(root.get("featured"), featured));
            }
            if (minPrice != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("price"), minPrice));
            }
            if (maxPrice != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("price"), maxPrice));
            }
            if (normalizedSearch != null) {
                String pattern = "%" + normalizedSearch.toLowerCase(Locale.ROOT) + "%";
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("name")), pattern),
                        cb.like(cb.lower(root.get("brand")), pattern),
                        cb.like(cb.lower(root.get("description")), pattern)
                ));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return productRepository.findAll(spec, pageable);
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product not found"));
    }

    public List<String> getAllBrands() {
        return productRepository.findAllBrands();
    }

    public Product createProduct(ProductRequest request) {
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Category not found"));

        Product product = new Product();
        applyProductFields(product, request, category);
        product.setSlug(generateUniqueSlug(request.getName()));
        return productRepository.save(product);
    }

    public Product updateProduct(Long id, ProductRequest request) {
        Product product = getProductById(id);
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Category not found"));

        applyProductFields(product, request, category);
        return productRepository.save(product);
    }

    public void deleteProduct(Long id) {
        Product product = getProductById(id);
        productRepository.delete(product);
    }

    public List<Review> getReviews(Long productId) {
        getProductById(productId);
        return reviewRepository.findByProductIdOrderByCreatedAtDesc(productId);
    }

    @Transactional
    public Review addReview(Long productId, User user, ReviewRequest request) {
        Product product = getProductById(productId);
        Review review = new Review();
        review.setProduct(product);
        review.setUser(user);
        review.setRating(request.getRating());
        review.setComment(request.getComment().trim());
        Review saved = reviewRepository.save(review);

        List<Review> allReviews = reviewRepository.findByProductIdOrderByCreatedAtDesc(productId);
        double avg = allReviews.stream().mapToInt(Review::getRating).average().orElse(4.5);
        product.setRating(Math.round(avg * 10.0) / 10.0);
        product.setReviewCount(allReviews.size());
        productRepository.save(product);

        return saved;
    }

    private void applyProductFields(Product product, ProductRequest request, Category category) {
        product.setName(request.getName().trim());
        product.setBrand(request.getBrand().trim());
        product.setDescription(request.getDescription().trim());
        product.setPrice(request.getPrice());
        product.setMrp(request.getMrp());
        product.setStock(request.getStock());
        product.setImageUrl(request.getImageUrl().trim());
        product.setSpecs(request.getSpecs());
        product.setFeatured(Boolean.TRUE.equals(request.getFeatured()));
        product.setWarrantyMonths(request.getWarrantyMonths() == null ? 12 : request.getWarrantyMonths());
        product.setCategory(category);
    }

    private String generateUniqueSlug(String name) {
        String base = name.toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("(^-|-$)", "");
        String slug = base;
        int counter = 1;
        while (productRepository.existsBySlug(slug)) {
            slug = base + "-" + counter++;
        }
        return slug;
    }
}
