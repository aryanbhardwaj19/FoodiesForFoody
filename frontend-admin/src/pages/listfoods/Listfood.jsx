import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getFoods, deleteFood } from '../../services/Foodservice'; // Import from the services

function Listfood() {
  const [foods, setFoods] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        setIsLoading(true);
        const data = await getFoods();
        setFoods(data);
      } catch (error) {
        console.error('Error fetching food items:', error);
        toast.error('Failed to fetch food items');
      } finally {
        setIsLoading(false);
      }
    };

    fetchFoods();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteFood(id);
      setFoods((prevFoods) => prevFoods.filter((food) => food.id !== id));
      toast.success('Food item deleted successfully');
    } catch (error) {
      console.error('Error deleting food item:', error);
      toast.error('Failed to delete food item');
    }
    setDeleteTarget(null);
  };

  return (
    <div className="animate-slide-up">
      {/* Page Header */}
      <div className="page-header page-header-split">
        <div>
          <h1 className="page-title">Food Items</h1>
          <p className="page-subtitle">
            {foods.length > 0
              ? `${foods.length} item${foods.length !== 1 ? 's' : ''} in your menu`
              : 'Manage your food inventory'}
          </p>
        </div>
      </div>

      {/* Stats Bar */}
      {!isLoading && foods.length > 0 && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Total Items</div>
            <div className="stat-value">{foods.length}</div>
            <div className="stat-trend up">
              <i className="bi bi-arrow-up-short"></i>
              Active
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Categories</div>
            <div className="stat-value">{new Set(foods.map(f => f.category)).size}</div>
            <div className="stat-trend up">
              <i className="bi bi-grid-3x3-gap"></i>
              Types
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Avg Price</div>
            <div className="stat-value">
              ${foods.length > 0 ? (foods.reduce((sum, f) => sum + Number(f.price), 0) / foods.length).toFixed(0) : '0'}
            </div>
            <div className="stat-trend up">
              <i className="bi bi-currency-dollar"></i>
              Menu
            </div>
          </div>
        </div>
      )}

      {/* Table Card */}
      <div className="card-modern">
        {isLoading ? (
          <div className="table-scroll">
            <table className="table-modern">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th style={{ width: '120px', textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 6 }).map((_, index) => (
                  <tr key={`skeleton-${index}`}>
                    <td><div className="skeleton skeleton-line skeleton-line-lg"></div></td>
                    <td><div className="skeleton skeleton-line"></div></td>
                    <td><div className="skeleton skeleton-pill"></div></td>
                    <td><div className="skeleton skeleton-line skeleton-line-sm"></div></td>
                    <td><div className="skeleton skeleton-icon"></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : foods.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-art" aria-hidden="true">
              <svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
                <rect x="26" y="34" width="108" height="68" rx="12" fill="#EEF2FF" />
                <path d="M50 54h60l-8 35H58L50 54Z" fill="#C7D2FE" />
                <circle cx="64" cy="95" r="5" fill="#818CF8" />
                <circle cx="96" cy="95" r="5" fill="#818CF8" />
                <path d="M62 34c4-7 14-11 18-11s14 4 18 11" stroke="#6366F1" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </div>
            <div className="empty-state-title">No food items yet</div>
            <div className="empty-state-text">
              Get started by adding your first food item to the menu.
            </div>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="table-modern">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th style={{ width: '120px', textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {foods.map((food) => (
                  <tr key={food.id}>
                    <td>
                      <span className="food-name-text">{food.name}</span>
                    </td>
                    <td>
                      <span className="food-description-text">{food.description}</span>
                    </td>
                    <td>
                      <span className={`category-badge ${food.category}`}>
                        {food.category}
                      </span>
                    </td>
                    <td>
                      <span className="price-display">${food.price}</span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        className="btn-icon"
                        onClick={() => navigate(`/edit/${food.id}`)}
                        aria-label={`Edit ${food.name}`}
                        title={`Edit ${food.name}`}
                        style={{ marginRight: '6px' }}
                      >
                        <i className="bi bi-pencil-square"></i>
                        <span className="tooltip-text">Edit</span>
                      </button>
                      <button
                        className="btn-icon danger"
                        onClick={() => setDeleteTarget(food)}
                        aria-label={`Delete ${food.name}`}
                        title={`Delete ${food.name}`}
                      >
                        <i className="bi bi-trash3"></i>
                        <span className="tooltip-text">Delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="modal-overlay" onClick={() => setDeleteTarget(null)}>
          <div className="modal-content-modern" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-modern">
              <div className="delete-confirm-icon">
                <i className="bi bi-exclamation-triangle"></i>
              </div>
              <h3 className="modal-title">Delete "{deleteTarget.name}"?</h3>
              <p className="modal-text">This action cannot be undone. This food item will be permanently removed from your menu.</p>
            </div>
            <div className="modal-footer-modern">
              <button
                className="btn-modern btn-secondary-modern"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>
              <button
                className="btn-modern btn-danger-modern"
                onClick={() => handleDelete(deleteTarget.id)}
              >
                <i className="bi bi-trash3"></i>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Listfood;
