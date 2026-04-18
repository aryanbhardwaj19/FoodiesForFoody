import React, { useContext } from 'react';
import { StoreContext } from '../../context/Storecontext';
import FoodItem from '../../components/fooditem/Fooditem'; // Importing the separated component
const FoodDisplay = ({ category, searchText }) => {
  const { foodList, isLoadingFoods } = useContext(StoreContext);

  console.log("FoodDisplay - Received Category:", category);
  console.log("FoodDisplay - Received Search Text:", searchText);
  console.log("FoodDisplay - foodList:", foodList);

  const normalizedCategory = category ? category.toLowerCase().trim().replace(/\s/g, '') : '';
  const normalizedSearchText = searchText ? searchText.toLowerCase().trim() : '';

  const filteredFoods = foodList.filter(food => {
    const normalizedFoodCategory = food.category ? food.category.toLowerCase().trim().replace(/\s/g, '') : '';
    const normalizedFoodName = food.name ? food.name.toLowerCase().trim() : '';

    const categoryMatch = normalizedCategory === 'all' || normalizedFoodCategory === normalizedCategory;
    const searchMatch = normalizedSearchText
      ? normalizedFoodName.includes(normalizedSearchText)
      : true;

    const shouldInclude = categoryMatch && searchMatch;
    console.log(`Food: ${food.name}, Food Category: "${food.category}", Normalized Food Category (no spaces): "${normalizedFoodCategory}", Current Category: "${category}", Normalized Category (no spaces): "${normalizedCategory}", Search Text: "${searchText}", Normalized Search Text: "${normalizedSearchText}", Category Match: ${categoryMatch}, Search Match: ${searchMatch}, Include: ${shouldInclude}`);
    return shouldInclude;
  });

  console.log("FoodDisplay - filteredFoods:", filteredFoods);

  return (
    <div className="food-grid-shell">
      <div className="row g-4 justify-content-start food-grid">
        {isLoadingFoods ? (
          Array.from({ length: 6 }).map((_, index) => (
            <div key={`food-skeleton-${index}`} className="col-12 col-md-6 col-lg-4 d-flex justify-content-center food-grid-col">
              <div className="food-card-skeleton">
                <div className="skeleton-box food-skeleton-image"></div>
                <div className="food-skeleton-body">
                  <div className="skeleton-box food-skeleton-line-lg"></div>
                  <div className="skeleton-box food-skeleton-line"></div>
                  <div className="skeleton-box food-skeleton-line-sm"></div>
                </div>
              </div>
            </div>
          ))
        ) : filteredFoods && filteredFoods.length > 0 ? (
          filteredFoods.map((food) => (
            <div key={food.id} className="col-12 col-md-6 col-lg-4 d-flex justify-content-center food-grid-col">
              <FoodItem food={food} />
            </div>
          ))
        ) : (
          <div className="empty-food-search">
            <div className="empty-food-search-art" aria-hidden="true">
              <svg viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="26" width="112" height="72" rx="14" fill="#FFF7ED" />
                <rect x="38" y="48" width="76" height="14" rx="7" fill="#FDBA74" />
                <rect x="38" y="68" width="56" height="12" rx="6" fill="#FED7AA" />
                <circle cx="138" cy="80" r="22" fill="#FDBA74" />
                <circle cx="138" cy="80" r="14" fill="#F97316" />
                <path d="M152 94l12 12" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </div>
            <h4>No food items found</h4>
            <p>
              Try another category or search term to discover dishes you&apos;ll love.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;
