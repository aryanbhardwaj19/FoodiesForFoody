import React, { useEffect } from 'react';
import Menubar from './components/menubar/Menubar';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/home/Home';
import Contactus from './pages/contactus/Contactus';
import Explorefood from './pages/explorefood/Explorefood';
import Fooddetails from './pages/fooddetails/Fooddetails';
import Cart from './pages/cart/Cart';
import Placeorder from './pages/placeorder/Placeorder';
import Login from './components/login/Login';
import Register from './components/register/Register';
import NotFound from './pages/notfound/NotFound';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

const App = () => {
  useEffect(() => {
    document.title = 'FoodiesForFoody';
  }, []);

  return (
    <div className="app-shell">
      <Menubar />
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
      />

      <div className="app-route-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explorefood />} />
          <Route path="/contact-us" element={<Contactus />} />
          <Route path="/food/:id" element={<Fooddetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<Placeorder />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
