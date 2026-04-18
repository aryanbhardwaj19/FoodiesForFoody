import React, { useState } from 'react'; // Import useState from React
import Header from '../../components/header/Header';
import ExploreMenu from '../../components/exploremenu/Exploremenu';
import FoodDisplay from '../../components/fooddisplay/Fooddisplay';

const Home = () => {
  const [category, setCategory] = useState('All');
  return (
    <main className="home-page">
      <Header />
      <div className="container home-content-sections">
        <ExploreMenu category={category} setCategory={setCategory} />
        <FoodDisplay category={category } searchText={''}/> {/* Corrected prop name */}
      </div>
    </main>
  );
};

export default Home;
