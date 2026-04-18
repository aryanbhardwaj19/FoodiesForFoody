package com.foody.foodiesapi.service;

import com.foody.foodiesapi.entity.OrderEntity;
import com.foody.foodiesapi.io.OrderBillingAddressRequest;
import com.foody.foodiesapi.io.OrderItemRequest;
import com.foody.foodiesapi.io.OrderRequest;
import com.foody.foodiesapi.io.OrderResponse;
import com.foody.foodiesapi.repository.OrderRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Comparator;
import java.util.List;

@Service
@AllArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;

    @Override
    public OrderResponse placeOrder(OrderRequest request) {
        if (request.getItems() == null || request.getItems().isEmpty()) {
            throw new IllegalArgumentException("Order must contain at least one item");
        }

        OrderEntity newOrder = new OrderEntity();
        newOrder.setUserId(request.getUserId());
        newOrder.setUserEmail(request.getUserEmail());
        newOrder.setItems(request.getItems().stream()
                .map(item -> new OrderEntity.OrderItemEntity(
                        item.getFoodId(),
                        item.getName(),
                        item.getQuantity(),
                        item.getPrice()
                ))
                .toList());
        newOrder.setSubtotal(request.getSubtotal());
        newOrder.setShipping(request.getShipping());
        newOrder.setTotal(request.getTotal());
        newOrder.setStatus("PLACED");
        newOrder.setCreatedAt(Instant.now().toString());

        if (request.getBillingAddress() != null) {
            newOrder.setBillingAddress(new OrderEntity.BillingAddressEntity(
                    request.getBillingAddress().getFirstName(),
                    request.getBillingAddress().getLastName(),
                    request.getBillingAddress().getEmail(),
                    request.getBillingAddress().getAddress(),
                    request.getBillingAddress().getAddress2(),
                    request.getBillingAddress().getCountry(),
                    request.getBillingAddress().getState(),
                    request.getBillingAddress().getZip()
            ));
        }

        return convertToResponse(orderRepository.save(newOrder));
    }

    @Override
    public List<OrderResponse> readOrders() {
        return orderRepository.findAll().stream()
                .sorted(Comparator.comparing(OrderEntity::getCreatedAt).reversed())
                .map(this::convertToResponse)
                .toList();
    }

    @Override
    public List<OrderResponse> readOrdersByUser(String userIdOrEmail) {
        List<OrderEntity> byUserId = orderRepository.findByUserId(userIdOrEmail);
        if (!byUserId.isEmpty()) {
            return byUserId.stream()
                    .sorted(Comparator.comparing(OrderEntity::getCreatedAt).reversed())
                    .map(this::convertToResponse)
                    .toList();
        }

        return orderRepository.findByUserEmail(userIdOrEmail).stream()
                .sorted(Comparator.comparing(OrderEntity::getCreatedAt).reversed())
                .map(this::convertToResponse)
                .toList();
    }

    private OrderResponse convertToResponse(OrderEntity entity) {
        return new OrderResponse(
                entity.getId(),
                entity.getUserId(),
                entity.getUserEmail(),
                entity.getItems().stream()
                        .map(item -> new OrderItemRequest(
                                item.getFoodId(),
                                item.getName(),
                                item.getQuantity(),
                                item.getPrice()
                        ))
                        .toList(),
                entity.getSubtotal(),
                entity.getShipping(),
                entity.getTotal(),
                entity.getStatus(),
                entity.getCreatedAt(),
                entity.getBillingAddress() == null
                        ? null
                        : new OrderBillingAddressRequest(
                        entity.getBillingAddress().getFirstName(),
                        entity.getBillingAddress().getLastName(),
                        entity.getBillingAddress().getEmail(),
                        entity.getBillingAddress().getAddress(),
                        entity.getBillingAddress().getAddress2(),
                        entity.getBillingAddress().getCountry(),
                        entity.getBillingAddress().getState(),
                        entity.getBillingAddress().getZip()
                )
        );
    }
}
