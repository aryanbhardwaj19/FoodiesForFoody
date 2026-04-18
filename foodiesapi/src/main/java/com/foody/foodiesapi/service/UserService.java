package com.foody.foodiesapi.service;

import com.foody.foodiesapi.io.AuthenticationRequest;
import com.foody.foodiesapi.io.AuthenticationResponse;
import com.foody.foodiesapi.io.UserRequest;
import com.foody.foodiesapi.io.UserResponse;

public interface UserService {
    UserResponse registerUser(UserRequest request);
    AuthenticationResponse loginUser(AuthenticationRequest request);
    UserResponse readUserById(String id);
}
