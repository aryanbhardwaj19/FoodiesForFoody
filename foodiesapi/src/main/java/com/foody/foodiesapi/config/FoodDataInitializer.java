package com.foody.foodiesapi.config;

import com.foody.foodiesapi.entity.FoodEntity;
import com.foody.foodiesapi.repository.FoodRepository;
import lombok.AllArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
@AllArgsConstructor
public class FoodDataInitializer {

    private final FoodRepository foodRepository;

    @Bean
    CommandLineRunner seedFoodData() {
        return args -> {
            if (foodRepository.count() > 0) {
                return;
            }

            List<FoodEntity> starterFoods = List.of(
                    FoodEntity.builder()
                            .name("Paneer Tikka Bowl")
                            .description("Smoky paneer, herbed rice, and mint chutney.")
                            .price(249)
                            .category("veg")
                            .imageUrl("https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80")
                            .build(),
                    FoodEntity.builder()
                            .name("Chicken Biryani")
                            .description("Aromatic dum biryani with raita on the side.")
                            .price(319)
                            .category("nonveg")
                            .imageUrl("https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=900&q=80")
                            .build(),
                    FoodEntity.builder()
                            .name("Fish Fry Platter")
                            .description("Crispy coastal fish fry with lemon butter.")
                            .price(289)
                            .category("fish")
                            .imageUrl("https://images.unsplash.com/photo-1544943910-4c1dc44aab44?auto=format&fit=crop&w=900&q=80")
                            .build(),
                    FoodEntity.builder()
                            .name("Loaded Veggie Wrap")
                            .description("Fresh veggies, hummus, and spicy mayo wrap.")
                            .price(179)
                            .category("snacks")
                            .imageUrl("https://images.unsplash.com/photo-1585238341986-81f2054340f3?auto=format&fit=crop&w=900&q=80")
                            .build()
            );

            foodRepository.saveAll(starterFoods);
        };
    }
}
