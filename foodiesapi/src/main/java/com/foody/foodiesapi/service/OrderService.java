package com.foody.foodiesapi.service;

import com.foody.foodiesapi.io.OrderRequest;
import com.foody.foodiesapi.io.OrderResponse;

import java.util.List;

public interface OrderService {
    OrderResponse placeOrder(OrderRequest request);
    List<OrderResponse> readOrders();
    List<OrderResponse> readOrdersByUser(String userIdOrEmail);
}
