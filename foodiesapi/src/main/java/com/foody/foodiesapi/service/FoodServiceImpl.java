package com.foody.foodiesapi.service;

import com.foody.foodiesapi.entity.FoodEntity;
import com.foody.foodiesapi.io.FoodRequest;
import com.foody.foodiesapi.io.FoodResponse;
import com.foody.foodiesapi.repository.FoodRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.util.Base64;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class FoodServiceImpl implements FoodService {

    private final S3Client s3Client;
    private final FoodRepository foodRepository;

    @Value("${aws.bucket.name}")
    private String bucketName;

    public FoodServiceImpl(S3Client s3Client, FoodRepository foodRepository) {
        this.s3Client = s3Client;
        this.foodRepository = foodRepository;
    }

    @Override
    public String uploadFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Image file is required");
        }

        try {
            String originalFilename = file.getOriginalFilename();
            String fileExtension = "";

            if (originalFilename != null && originalFilename.contains(".")) {
                fileExtension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }

            String key = UUID.randomUUID().toString() + fileExtension;

            PutObjectRequest putObjectRequest = PutObjectRequest.builder()
                    .bucket(bucketName)
                    .key(key)
                    .contentType(file.getContentType())
                    .build();

            s3Client.putObject(putObjectRequest, RequestBody.fromBytes(file.getBytes()));

            return "https://" + bucketName + ".s3.amazonaws.com/" + key;

        } catch (Exception e) {
            try {
                return buildInlineImageUrl(file);
            } catch (Exception fallbackError) {
                throw new RuntimeException("Failed to upload file", fallbackError);
            }
        }
    }

    @Override
    public FoodResponse addFood(FoodRequest request, MultipartFile file) {
        FoodEntity newFoodEntity = convertToEntity(request);
        String imageUrl = uploadFile(file);
        newFoodEntity.setImageUrl(imageUrl);

        FoodEntity savedEntity = foodRepository.save(newFoodEntity);
        return convertToResponse(savedEntity);
    }

    @Override
    public FoodResponse updateFood(String id, FoodRequest request, MultipartFile file) {
        FoodEntity existingFood = foodRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Food not found for the id: " + id));

        existingFood.setName(request.getName());
        existingFood.setDescription(request.getDescription());
        existingFood.setCategory(request.getCategory());
        existingFood.setPrice(request.getPrice());

        if (file != null && !file.isEmpty()) {
            String existingImageUrl = existingFood.getImageUrl();
            if (isS3ImageUrl(existingImageUrl)) {
                String existingFilename = existingImageUrl.substring(existingImageUrl.lastIndexOf('/') + 1);
                deleteFile(existingFilename);
            }
            existingFood.setImageUrl(uploadFile(file));
        }

        FoodEntity updatedEntity = foodRepository.save(existingFood);
        return convertToResponse(updatedEntity);
    }

    @Override
    public List<FoodResponse> readFoods() {
        List<FoodEntity> databaseEntries = foodRepository.findAll();
        return databaseEntries.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public FoodResponse readFood(String id) {
        FoodEntity existingFood = foodRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Food not found for the id: " + id));
        return convertToResponse(existingFood);
    }

    @Override
    public boolean deleteFile(String fileName) {
        DeleteObjectRequest deleteObjectRequest = DeleteObjectRequest.builder()
                .bucket(bucketName)
                .key(fileName)
                .build();
        s3Client.deleteObject(deleteObjectRequest);
        return true;
    }

    @Override
    public void deleteFood(String id) {
        FoodResponse response = readFood(id);
        String imageUrl = response.getImageUrl();
        if (isS3ImageUrl(imageUrl)) {
            String filename = imageUrl.substring(imageUrl.lastIndexOf('/') + 1);
            try {
                deleteFile(filename);
            } catch (Exception ignored) {
                // best-effort cleanup of remote image
            }
        }

        foodRepository.deleteById(response.getId());
    }

    private String buildInlineImageUrl(MultipartFile file) throws Exception {
        String contentType = file.getContentType() != null ? file.getContentType() : "image/jpeg";
        String encoded = Base64.getEncoder().encodeToString(file.getBytes());
        return "data:" + contentType + ";base64," + encoded;
    }

    private boolean isS3ImageUrl(String imageUrl) {
        return imageUrl != null && imageUrl.startsWith("https://" + bucketName + ".s3.amazonaws.com/");
    }

    private FoodEntity convertToEntity(FoodRequest request) {
        return FoodEntity.builder()
                .name(request.getName())
                .description(request.getDescription())
                .category(request.getCategory())
                .price(request.getPrice())
                .build();
    }

    private FoodResponse convertToResponse(FoodEntity entity) {
        return FoodResponse.builder()
                .id(entity.getId())
                .name(entity.getName())
                .description(entity.getDescription())
                .category(entity.getCategory())
                .price(entity.getPrice())
                .imageUrl(entity.getImageUrl())
                .build();
    }
}
