package com.foody.foodiesapi.controller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.foody.foodiesapi.io.FoodRequest;
import com.foody.foodiesapi.io.FoodResponse;
import com.foody.foodiesapi.service.FoodService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
@AllArgsConstructor
@CrossOrigin("*")
public class FoodController {

    private final FoodService foodService;

    @PostMapping
    public FoodResponse addFood(
            @RequestPart("food") String foodString,
            @RequestPart("file") MultipartFile file) {
        FoodRequest request = parseFoodRequest(foodString);
        return foodService.addFood(request, file);
    }

    @PutMapping("/{id}")
    public FoodResponse updateFood(
            @PathVariable String id,
            @RequestPart("food") String foodString,
            @RequestPart(value = "file", required = false) MultipartFile file) {
        FoodRequest request = parseFoodRequest(foodString);
        return foodService.updateFood(id, request, file);
    }

    @GetMapping("")
    public List<FoodResponse> readFoods() {
        return foodService.readFoods(); // ✅ Fixed here
    }

    @GetMapping("/{id}")
    public FoodResponse readFood(@PathVariable String id) {
        return foodService.readFood(id);
    }
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteFood(@PathVariable String id){
        foodService.deleteFood(id);
    }

    private FoodRequest parseFoodRequest(String foodString) {
        ObjectMapper objectMapper = new ObjectMapper();
        try {
            return objectMapper.readValue(foodString, FoodRequest.class);
        } catch (JsonProcessingException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid JSON format");
        }
    }
}
