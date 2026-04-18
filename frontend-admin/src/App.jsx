import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/sidebar/Sidebar';
import Menubar from './components/menubar/Menubar';
import './App.css';

// Page components
import Addfood from './pages/addfood/Addfood';
import Editfood from './pages/editfood/Editfood';
import Listfood from './pages/listfoods/Listfood';
import Orders from './pages/orders/Orders';
import NotFound from './pages/notfound/NotFound';
import AdminLogin from './components/auth/AdminLogin';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Toastify
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AdminLayout = () => {
  const [sidebarVisible, setSidebarVisible] = useState(window.innerWidth >= 768);
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);
  const location = useLocation();
  const isMobile = viewportWidth < 768;

  useEffect(() => {
    const handleResize = () => {
      const nextWidth = window.innerWidth;
      setViewportWidth(nextWidth);
      if (nextWidth < 768) {
        setSidebarVisible(false);
      } else if (nextWidth <= 1100) {
        setSidebarVisible(true);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) {
      setSidebarVisible(false);
    }
  }, [location.pathname, isMobile]);

  const toggleSidebar = () => {
    if (viewportWidth <= 1100 && viewportWidth >= 768) return;
    setSidebarVisible(!sidebarVisible);
  };

  // Derive page info from route for breadcrumbs
  const getPageInfo = () => {
    if (location.pathname.startsWith('/edit/')) {
      return { title: 'Edit Food Item', breadcrumb: 'Edit Food' };
    }

    switch (location.pathname) {
      case '/add':
        return { title: 'Add Food Item', breadcrumb: 'Add Food' };
      case '/list':
        return { title: 'Food Items', breadcrumb: 'List Food' };
      case '/orders':
        return { title: 'Orders', breadcrumb: 'Orders' };
      default:
        return { title: 'Food Items', breadcrumb: 'List Food' };
    }
  };

  const pageInfo = getPageInfo();

  return (
    <div className="admin-layout" id="wrapper">
      <Sidebar sidebarVisible={sidebarVisible} currentPath={location.pathname} />
      {isMobile && sidebarVisible && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close sidebar drawer"
          onClick={() => setSidebarVisible(false)}
        />
      )}

      {/* Page content wrapper */}
      <div className={`admin-main ${!sidebarVisible ? 'sidebar-collapsed' : ''}`} id="page-content-wrapper">
        <Menubar toggleSidebar={toggleSidebar} breadcrumb={pageInfo.breadcrumb} />

        {/* Page content */}
        <div className="admin-content">
          <Routes>
            <Route path="/add" element={<Addfood />} />
            <Route path="/edit/:id" element={<Editfood />} />
            <Route path="/list" element={<Listfood />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/" element={<Listfood />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  useEffect(() => {
    document.title = 'FoodiesForFoody — Admin';
  }, []);

  return (
    <>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
      />
      <Routes>
        <Route path="/login" element={<AdminLogin />} />
        <Route
          path="*"
          element={(
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          )}
        />
      </Routes>
    </>
  );
};

export default App;
