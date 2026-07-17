import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Package, MapPin, LogOut } from 'lucide-react';
import './Profile.css';

interface Order {
  _id: string;
  totalAmount: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
  items: {
    productId: {
      title: string;
      price: number;
      images: string[];
    };
    quantity: number;
    selectedSize?: string;
    selectedColor?: string;
  }[];
}

export const Profile: React.FC = () => {
  const { user, token, logout, updateShippingAddress, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  
  // Shipping Address Form State
  const [street, setStreet] = useState(user?.shippingAddress?.street || '');
  const [city, setCity] = useState(user?.shippingAddress?.city || '');
  const [postalCode, setPostalCode] = useState(user?.shippingAddress?.postalCode || '');
  const [country, setCountry] = useState(user?.shippingAddress?.country || 'Bangladesh');
  const [phone, setPhone] = useState(user?.shippingAddress?.phone || '');
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login?redirect=/profile');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) return;
      setLoadingOrders(true);
      try {
        const response = await fetch(`${API_URL}/orders/my-orders`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (response.ok) {
          const data = await response.json();
          setOrders(data);
        } else {
          throw new Error('Failed to fetch from backend');
        }
      } catch (error) {
        console.log('Backend offline or error fetching orders, reading mock checkout history');
        const savedMockOrders = localStorage.getItem(`mock_orders_${user?.firebaseUid}`);
        if (savedMockOrders) {
          setOrders(JSON.parse(savedMockOrders));
        }
      } finally {
        setLoadingOrders(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user, token]);

  const handleAddressSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(false);

    await updateShippingAddress({
      street,
      city,
      postalCode,
      country,
      phone
    });

    setSaveSuccess(true);
    setIsEditingAddress(false);
    setTimeout(() => setSaveSuccess(false), 4000);
  };

  if (authLoading || !user) {
    return (
      <div className="profile-loading flex-center">
        <div className="spinner"></div>
        <span>Loading profile details...</span>
      </div>
    );
  }

  return (
    <div className="profile-page container">
      <div className="profile-header">
        <h1>My Account</h1>
        <button onClick={logout} className="btn btn-outline logout-btn">
          <LogOut size={16} /> Logout
        </button>
      </div>

      <div className="profile-layout">
        {/* Profile Sidebar */}
        <aside className="profile-sidebar-card">
          <div className="profile-user-info">
            <div className="user-avatar-badge flex-center">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <span className="role-tag">{user.role.toUpperCase()}</span>
          </div>

          <hr className="profile-divider" />

          {/* Address display / form */}
          <div className="profile-address-box">
            <div className="box-header-row">
              <h3>
                <MapPin size={18} /> Shipping Address
              </h3>
              {!isEditingAddress && (
                <button onClick={() => setIsEditingAddress(true)} className="edit-btn">
                  Edit
                </button>
              )}
            </div>

            {saveSuccess && <div className="success-banner">Address updated successfully!</div>}

            {isEditingAddress ? (
              <form onSubmit={handleAddressSave} className="address-edit-form">
                <div className="form-field">
                  <label htmlFor="street-input">Street Address</label>
                  <input
                    id="street-input"
                    type="text"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    required
                  />
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="city-input">City</label>
                    <input
                      id="city-input"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="zip-input">Postal Code</label>
                    <input
                      id="zip-input"
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="country-input">Country</label>
                  <input
                    id="country-input"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="phone-input">Phone Number</label>
                  <input
                    id="phone-input"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="form-actions">
                  <button type="button" onClick={() => setIsEditingAddress(false)} className="btn btn-outline">
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save
                  </button>
                </div>
              </form>
            ) : user.shippingAddress?.street ? (
              <div className="address-display">
                <p><strong>Street:</strong> {user.shippingAddress.street}</p>
                <p><strong>City:</strong> {user.shippingAddress.city} - {user.shippingAddress.postalCode}</p>
                <p><strong>Country:</strong> {user.shippingAddress.country}</p>
                <p><strong>Phone:</strong> {user.shippingAddress.phone}</p>
              </div>
            ) : (
              <div className="empty-address-message">
                <p>No shipping address configured.</p>
                <button onClick={() => setIsEditingAddress(true)} className="btn btn-outline btn-sm">
                  Add Address
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* Order History Area */}
        <main className="profile-main">
          <h2>
            <Package size={22} /> Order History
          </h2>

          {loadingOrders ? (
            <div className="orders-loading flex-center">
              <div className="spinner"></div>
              <span>Fetching your order history...</span>
            </div>
          ) : orders.length === 0 ? (
            <div className="empty-orders-view flex-center">
              <p>You haven't placed any orders yet.</p>
              <button className="btn btn-primary" onClick={() => navigate('/shop')}>Start Shopping</button>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order._id} className="order-card">
                  <div className="order-card-header">
                    <div className="order-meta">
                      <span className="order-id">ID: #{order._id.slice(-8).toUpperCase()}</span>
                      <span className="order-date">
                        Placed on {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="order-tags">
                      <span className={`order-status-badge ${order.orderStatus}`}>
                        {order.orderStatus.toUpperCase()}
                      </span>
                      <span className={`payment-status-badge ${order.paymentStatus}`}>
                        {order.paymentStatus.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div className="order-card-items">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="order-item-row">
                        <img 
                          src={item.productId.images?.[0] || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=100'} 
                          alt={item.productId.title} 
                          className="order-item-img"
                        />
                        <div className="order-item-details">
                          <h4>{item.productId.title}</h4>
                          <div className="order-item-options">
                            {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                            {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                            <span>Qty: {item.quantity}</span>
                          </div>
                        </div>
                        <span className="order-item-price">
                          ৳{(item.productId.price) * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="order-card-footer">
                    <span>Total Amount</span>
                    <span className="order-total-amount">৳{order.totalAmount}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
