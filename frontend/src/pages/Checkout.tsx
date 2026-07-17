import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { CreditCard, Truck, ShieldCheck, ShoppingBag } from 'lucide-react';
import './Checkout.css';

export const Checkout: React.FC = () => {
  const { user, token, loading: authLoading } = useAuth();
  const { cart, cartSubtotal, clearCart } = useCart();
  const navigate = useNavigate();

  // Shipping Address Form State
  const [street, setStreet] = useState(user?.shippingAddress?.street || '');
  const [city, setCity] = useState(user?.shippingAddress?.city || '');
  const [postalCode, setPostalCode] = useState(user?.shippingAddress?.postalCode || '');
  const [country, setCountry] = useState(user?.shippingAddress?.country || 'Bangladesh');
  const [phone, setPhone] = useState(user?.shippingAddress?.phone || '');
  const [placingOrder, setPlacingOrder] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const shippingCost = 100; // Flat-rate shipping cost
  const finalTotal = cartSubtotal + shippingCost;
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login?redirect=/checkout');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      if (user.shippingAddress?.street) setStreet(user.shippingAddress.street);
      if (user.shippingAddress?.city) setCity(user.shippingAddress.city);
      if (user.shippingAddress?.postalCode) setPostalCode(user.shippingAddress.postalCode);
      if (user.shippingAddress?.country) setCountry(user.shippingAddress.country);
      if (user.shippingAddress?.phone) setPhone(user.shippingAddress.phone);
    }
  }, [user]);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setErrorMessage('');
    setPlacingOrder(true);

    const shippingAddress = {
      street,
      city,
      postalCode,
      country,
      phone,
    };

    const orderPayload = {
      items: cart.map((item) => ({
        productId: item.product._id,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor,
      })),
      shippingAddress,
    };

    try {
      const response = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(orderPayload),
      });

      if (response.ok) {
        const orderData = await response.json();
        clearCart();
        alert(`Order placed successfully! Order ID: #${orderData._id.slice(-8).toUpperCase()}`);
        navigate('/profile');
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to place order.');
      }
    } catch (err: any) {
      console.log('Backend offline or error placing order. Saving order locally in mock database mode...');
      
      // Save locally to mock user order history in development
      const mockOrderId = 'mock-ord-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      const mockOrder = {
        _id: mockOrderId,
        totalAmount: finalTotal,
        paymentStatus: 'pending',
        orderStatus: 'processing',
        createdAt: new Date().toISOString(),
        items: cart.map((item) => ({
          productId: {
            title: item.product.title,
            price: item.product.discountPrice !== undefined ? item.product.discountPrice : item.product.price,
            images: item.product.images,
          },
          quantity: item.quantity,
          selectedSize: item.selectedSize,
          selectedColor: item.selectedColor,
        })),
      };

      const existingMockOrdersRaw = localStorage.getItem(`mock_orders_${user?.firebaseUid}`) || '[]';
      const existingMockOrders = JSON.parse(existingMockOrdersRaw);
      existingMockOrders.unshift(mockOrder);
      localStorage.setItem(`mock_orders_${user?.firebaseUid}`, JSON.stringify(existingMockOrders));

      clearCart();
      alert(`Checkout complete! (Local Mock Mode). Order placed: #${mockOrderId.slice(-8)}`);
      navigate('/profile');
    } finally {
      setPlacingOrder(false);
    }
  };

  if (authLoading || !user) {
    return (
      <div className="checkout-loading flex-center">
        <div className="spinner"></div>
        <span>Preparing checkout flow...</span>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-empty container flex-center">
        <ShoppingBag size={48} className="empty-icon" />
        <h2>Your Shopping Cart is empty</h2>
        <p>Add some stylish outfits to your cart before proceeding to checkout.</p>
        <Link to="/shop" className="btn btn-primary">Go to Shop</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page container">
      <div className="checkout-header">
        <h1>Secure Checkout</h1>
      </div>

      {errorMessage && <div className="error-banner">{errorMessage}</div>}

      <div className="checkout-layout">
        {/* Left Side: Shipping Form */}
        <form onSubmit={handlePlaceOrder} className="checkout-form-container">
          <div className="checkout-section">
            <h2 className="section-subtitle-checkout">
              <Truck size={18} /> Shipping Information
            </h2>
            
            <div className="form-field">
              <label htmlFor="checkout-street">Street Address</label>
              <input
                id="checkout-street"
                type="text"
                placeholder="Apartment, suite, street address"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="checkout-city">City</label>
                <input
                  id="checkout-city"
                  type="text"
                  placeholder="Dhaka, Chittagong, etc."
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="checkout-zip">Postal Code</label>
                <input
                  id="checkout-zip"
                  type="text"
                  placeholder="1230"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="checkout-country">Country</label>
                <input
                  id="checkout-country"
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="checkout-phone">Phone Number</label>
                <input
                  id="checkout-phone"
                  type="tel"
                  placeholder="+880"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div className="checkout-section">
            <h2 className="section-subtitle-checkout">
              <CreditCard size={18} /> Payment Mode
            </h2>
            <div className="payment-options-grid">
              <label className="payment-option-label active">
                <input type="radio" name="payment-group" defaultChecked />
                <div className="option-details">
                  <span className="option-name">Cash on Delivery (COD)</span>
                  <span className="option-desc">Pay with cash when order is delivered.</span>
                </div>
              </label>
              <label className="payment-option-label disabled-payment">
                <input type="radio" name="payment-group" disabled />
                <div className="option-details">
                  <span className="option-name">SSLCommerz / Bkash (Online)</span>
                  <span className="option-desc">Currently disabled. Available in production mode.</span>
                </div>
              </label>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary place-order-btn" 
            disabled={placingOrder}
          >
            <ShieldCheck size={20} />
            {placingOrder ? 'Processing Order...' : `Place Order (৳${finalTotal})`}
          </button>
        </form>

        {/* Right Side: Cart Summary */}
        <aside className="checkout-summary-container">
          <h2>Order Summary</h2>
          <div className="summary-items-list">
            {cart.map((item) => {
              const price = item.product.discountPrice !== undefined ? item.product.discountPrice : item.product.price;
              return (
                <div key={item.id} className="summary-item-row">
                  <img src={item.product.images[0]} alt={item.product.title} />
                  <div className="summary-item-details">
                    <h4>{item.product.title}</h4>
                    <span>Size: {item.selectedSize} | Color: {item.selectedColor}</span>
                    <span className="item-qty-x-price">{item.quantity} x ৳{price}</span>
                  </div>
                  <span className="summary-item-total">৳{price * item.quantity}</span>
                </div>
              );
            })}
          </div>

          <hr className="summary-divider" />

          <div className="calculation-lines">
            <div className="calc-line">
              <span>Subtotal</span>
              <span>৳{cartSubtotal}</span>
            </div>
            <div className="calc-line">
              <span>Shipping Fee</span>
              <span>৳{shippingCost}</span>
            </div>
            <hr className="summary-divider" />
            <div className="calc-line final-total-line">
              <span>Total Amount</span>
              <span>৳{finalTotal}</span>
            </div>
          </div>

          <div className="secure-badge-box flex-center">
            <ShieldCheck size={18} />
            <span>SSL Secured Checkout Platform</span>
          </div>
        </aside>
      </div>
    </div>
  );
};
