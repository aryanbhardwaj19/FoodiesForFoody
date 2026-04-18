package com.foody.foodiesapi.io;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderResponse {
    private String id;
    private String userId;
    private String userEmail;
    private List<OrderItemRequest> items = new ArrayList<>();
    private double subtotal;
    private double shipping;
    private double total;
    private String status;
    private String createdAt;
    private OrderBillingAddressRequest billingAddress;
}
