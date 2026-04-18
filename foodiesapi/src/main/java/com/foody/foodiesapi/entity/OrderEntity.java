package com.foody.foodiesapi.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Document(collection = "orders")
public class OrderEntity {
    @Id
    private String id;
    private String userId;
    private String userEmail;
    private List<OrderItemEntity> items = new ArrayList<>();
    private double subtotal;
    private double shipping;
    private double total;
    private String status;
    private String createdAt;
    private BillingAddressEntity billingAddress;

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class OrderItemEntity {
        private String foodId;
        private String name;
        private int quantity;
        private double price;
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class BillingAddressEntity {
        private String firstName;
        private String lastName;
        private String email;
        private String address;
        private String address2;
        private String country;
        private String state;
        private String zip;
    }
}
