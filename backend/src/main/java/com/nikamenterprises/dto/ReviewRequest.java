package com.nikamenterprises.dto;

import jakarta.validation.constraints.*;

public class ReviewRequest {
    @NotNull(message = "Rating is required")
    @Min(1) @Max(5)
    private Integer rating;

    @NotBlank(message = "Comment is required")
    @Size(min = 3, max = 1000)
    private String comment;

    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
}
