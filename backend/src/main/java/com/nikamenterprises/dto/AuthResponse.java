package com.nikamenterprises.dto;

import com.nikamenterprises.entity.User;

public class AuthResponse {
    private String token;
    private String tokenType = "Bearer";
    private User user;

    public AuthResponse(String token, User user) {
        this.token = token;
        this.user = user;
    }

    public String getToken() { return token; }
    public String getTokenType() { return tokenType; }
    public User getUser() { return user; }
}
