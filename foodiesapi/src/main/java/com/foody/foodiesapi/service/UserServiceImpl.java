package com.foody.foodiesapi.service;
import com.foody.foodiesapi.entity.UserEntity;
import com.foody.foodiesapi.io.AuthenticationRequest;
import com.foody.foodiesapi.io.AuthenticationResponse;
import com.foody.foodiesapi.io.UserRequest;
import com.foody.foodiesapi.io.UserResponse;
import com.foody.foodiesapi.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@AllArgsConstructor
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    @Override
    public UserResponse registerUser(UserRequest request) {
        userRepository.findByEmail(request.getEmail()).ifPresent(user -> {
            throw new IllegalStateException("User already exists with email: " + request.getEmail());
        });
        UserEntity savedUser = userRepository.save(convertToEntity(request));
        return new UserResponse(savedUser.getName(), savedUser.getEmail(), savedUser.getPassword());
    }

    @Override
    public AuthenticationResponse loginUser(AuthenticationRequest request) {
        UserEntity user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new IllegalArgumentException("Invalid email or password");
        }

        return new AuthenticationResponse(user.getEmail(), UUID.randomUUID().toString());
    }

    @Override
    public UserResponse readUserById(String id) {
        UserEntity user = userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found for id: " + id));
        return new UserResponse(user.getName(), user.getEmail(), user.getPassword());
    }

    private UserEntity convertToEntity(UserRequest request) {
        UserEntity entity = new UserEntity();
        entity.setName(request.getName());
        entity.setEmail(request.getEmail());
        entity.setPassword(request.getPassword());
        return entity;
    }
}
