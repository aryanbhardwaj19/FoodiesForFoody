import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { getOrders } from '../../services/Orderservice';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setIsLoading(true);
        const data = await getOrders();
        setOrders(data);
      } catch (error) {
        console.error('Failed to load orders', error);
        toast.error('Failed to fetch orders');
      } finally {
        setIsLoading(false);
      }
    };

    loadOrders();
  }, []);

  return (
    <div className="animate-slide-up">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Orders</h1>
        <p className="page-subtitle">Track and manage customer orders</p>
      </div>

      <div className="card-modern">
        {isLoading ? (
          <div className="table-scroll">
            <table className="table-modern">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>User</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 5 }).map((_, index) => (
                  <tr key={`order-skeleton-${index}`}>
                    <td><div className="skeleton skeleton-line skeleton-line-sm"></div></td>
                    <td><div className="skeleton skeleton-line"></div></td>
                    <td><div className="skeleton skeleton-line"></div></td>
                    <td><div className="skeleton skeleton-line skeleton-line-sm"></div></td>
                    <td><div className="skeleton skeleton-pill"></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-art" aria-hidden="true">
              <svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="28" width="120" height="76" rx="14" fill="#EEF2FF" />
                <rect x="38" y="48" width="84" height="42" rx="8" fill="#C7D2FE" />
                <path d="M54 48v-6a26 26 0 0 1 52 0v6" stroke="#6366F1" strokeWidth="6" strokeLinecap="round" />
                <circle cx="70" cy="68" r="4" fill="#6366F1" />
                <circle cx="90" cy="68" r="4" fill="#6366F1" />
                <path d="M64 80h32" stroke="#818CF8" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </div>
            <div className="empty-state-title">No orders yet</div>
            <div className="empty-state-text">
              When customers place orders, they&apos;ll appear here for you to manage.
            </div>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="table-modern">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>User</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <span className="food-name-text">#{order.id?.slice(-6)}</span>
                    </td>
                    <td>
                      <span className="food-description-text">{order.userEmail || order.userId || 'Guest'}</span>
                    </td>
                    <td>
                      <span className="food-description-text">
                        {(order.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0)} items
                      </span>
                    </td>
                    <td>
                      <span className="price-display">₹{Number(order.total || 0).toFixed(2)}</span>
                    </td>
                    <td>
                      <span className="category-badge veg">{order.status || 'PLACED'}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders
