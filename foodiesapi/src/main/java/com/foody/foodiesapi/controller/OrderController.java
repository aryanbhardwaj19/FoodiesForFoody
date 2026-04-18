package com.foody.foodiesapi.controller;

import com.foody.foodiesapi.io.OrderRequest;
import com.foody.foodiesapi.io.OrderResponse;
import com.foody.foodiesapi.service.OrderService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin("*")
@AllArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    public OrderResponse placeOrder(@RequestBody OrderRequest request) {
        try {
            return orderService.placeOrder(request);
        } catch (IllegalArgumentException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, ex.getMessage());
        }
    }

    @GetMapping
    public List<OrderResponse> readOrders() {
        return orderService.readOrders();
    }

    @GetMapping("/{userId}")
    public List<OrderResponse> readOrdersByUser(@PathVariable String userId) {
        return orderService.readOrdersByUser(userId);
    }
}
