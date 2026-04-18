package com.foody.foodiesapi.controller;

import com.foody.foodiesapi.io.AuthenticationRequest;
import com.foody.foodiesapi.io.AuthenticationResponse;
import com.foody.foodiesapi.io.UserRequest;
import com.foody.foodiesapi.io.UserResponse;
import com.foody.foodiesapi.service.UserService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@AllArgsConstructor
@CrossOrigin("*")
public class UserController {

    private final UserService userService;

    @PostMapping({"/api/users/register", "/api/auth/register"})
    public UserResponse registerUser(@RequestBody UserRequest request) {
        try {
            return userService.registerUser(request);
        } catch (IllegalStateException ex) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, ex.getMessage());
        }
    }

    @PostMapping({"/api/users/login", "/api/auth/login"})
    public AuthenticationResponse loginUser(@RequestBody AuthenticationRequest request) {
        try {
            return userService.loginUser(request);
        } catch (IllegalArgumentException ex) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, ex.getMessage());
        }
    }

    @GetMapping("/api/users/{id}")
    public UserResponse readUser(@PathVariable String id) {
        try {
            return userService.readUserById(id);
        } catch (IllegalArgumentException ex) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, ex.getMessage());
        }
    }
}
