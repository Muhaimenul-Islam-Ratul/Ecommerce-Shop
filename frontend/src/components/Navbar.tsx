import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, User, Menu, X, Trash2, Plus, Minus, Search, ChevronDown } from 'lucide-react';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { cart, removeFromCart, updateQuantity, cartTotalItems, cartSubtotal } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMobileCategory, setActiveMobileCategory] = useState<string | null>(null);
  
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMobileMenuOpen(false);
    }
  };

  const toggleMobileCategory = (cat: string) => {
    if (activeMobileCategory === cat) {
      setActiveMobileCategory(null);
    } else {
      setActiveMobileCategory(cat);
    }
  };

  return (
    <>
      <header className="desktop-header-myntra navbar-header">
        <div className="desktop-header-inner container">
          {/* Mobile menu toggle */}
          <button className="navbar-mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <div className="header-logo">
            <Link to="/">
              <span className="logo-brand-main">VELOCITY</span><span className="logo-brand-accent">FIT</span>
            </Link>
          </div>

          {/* Main Navigation (Myntra-style Mega Menu) */}
          <nav className="header-nav-main navbar-nav-desktop">
            <ul className="nav-category-list">
              
              {/* Men Category */}
              <li className="nav-category-item" data-category="men">
                <Link to="/shop?category=Men" className="nav-category-link">Men</Link>
                <div className="mega-menu">
                  <div className="mega-menu-inner">
                    <div className="mega-menu-categories">
                      <div className="mega-menu-column">
                        <h4 className="mega-menu-heading">
                          <Link to="/shop?category=Polo">Topwear</Link>
                        </h4>
                        <ul className="mega-menu-links">
                          <li><Link to="/shop?search=Half Sleeve">Half Sleeve T-shirt</Link></li>
                          <li><Link to="/shop?search=Full Sleeve">Full Sleeve T-shirt</Link></li>
                          <li><Link to="/shop?category=Polo">Polo T-shirt</Link></li>
                          <li><Link to="/shop?search=Shirt">Shirt</Link></li>
                          <li><Link to="/shop?search=Panjabi">Panjabi</Link></li>
                          <li><Link to="/shop?search=Hoodie">Hoodie</Link></li>
                        </ul>
                      </div>
                      <div className="mega-menu-column">
                        <h4 className="mega-menu-heading">
                          <Link to="/shop?category=Pants">Bottomwear</Link>
                        </h4>
                        <ul className="mega-menu-links">
                          <li><Link to="/shop?search=Trouser">Comfy Trouser</Link></li>
                          <li><Link to="/shop?search=Jeans">Jeans</Link></li>
                          <li><Link to="/shop?search=Joggers">Joggers</Link></li>
                          <li><Link to="/shop?category=Pants">Chino Pants</Link></li>
                        </ul>
                      </div>
                      <div className="mega-menu-column">
                        <h4 className="mega-menu-heading">
                          <Link to="/shop?category=Accessories">Accessories</Link>
                        </h4>
                        <ul className="mega-menu-links">
                          <li><Link to="/shop?search=Mask">Face Mask</Link></li>
                          <li><Link to="/shop?search=Wallet">Wallet</Link></li>
                          <li><Link to="/shop?search=Belt">Belt</Link></li>
                        </ul>
                      </div>
                    </div>
                    
                    {/* Featured New Arrivals */}
                    <div className="mega-menu-products">
                      <h4 className="mega-menu-products-heading">New Arrivals</h4>
                      <div className="mega-menu-products-grid">
                        <Link to="/shop?category=Polo" className="mega-menu-product-card">
                          <div className="mega-menu-product-image">
                            <img src="https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=150" alt="Polo" />
                          </div>
                          <div className="mega-menu-product-info">
                            <div className="mega-menu-product-title">Mens Classic Polo</div>
                          </div>
                        </Link>
                        <Link to="/shop?category=Pants" className="mega-menu-product-card">
                          <div className="mega-menu-product-image">
                            <img src="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=150" alt="Chinos" />
                          </div>
                          <div className="mega-menu-product-info">
                            <div className="mega-menu-product-title">Slim Fit Chinos</div>
                          </div>
                        </Link>
                      </div>
                    </div>

                    <div className="mega-menu-view-all">
                      <Link to="/shop?category=Men">View All Men →</Link>
                    </div>
                  </div>
                </div>
              </li>

              {/* Women Category */}
              <li className="nav-category-item" data-category="women">
                <Link to="/shop?category=Womens" className="nav-category-link">Women</Link>
                <div className="mega-menu">
                  <div className="mega-menu-inner">
                    <div className="mega-menu-categories">
                      <div className="mega-menu-column">
                        <h4 className="mega-menu-heading">
                          <Link to="/shop?category=Womens">Western & Ethnic</Link>
                        </h4>
                        <ul className="mega-menu-links">
                          <li><Link to="/shop?search=Kurti">Kurti Tunic & Tops</Link></li>
                          <li><Link to="/shop?search=T-Shirt">T-Shirt</Link></li>
                          <li><Link to="/shop?search=Salwar">Salwar Kameez</Link></li>
                          <li><Link to="/shop?search=Co-ords">Co-ords</Link></li>
                          <li><Link to="/shop?search=Pajamas">Pajamas</Link></li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="mega-menu-products">
                      <h4 className="mega-menu-products-heading">New Arrivals</h4>
                      <div className="mega-menu-products-grid">
                        <Link to="/shop?search=Kurti" className="mega-menu-product-card">
                          <div className="mega-menu-product-image">
                            <img src="https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=150" alt="Kurti" />
                          </div>
                          <div className="mega-menu-product-info">
                            <div className="mega-menu-product-title">Womens Premium Kurti</div>
                          </div>
                        </Link>
                      </div>
                    </div>

                    <div className="mega-menu-view-all">
                      <Link to="/shop?category=Womens">View All Women →</Link>
                    </div>
                  </div>
                </div>
              </li>

              {/* Teens Category */}
              <li className="nav-category-item" data-category="teens">
                <Link to="/shop?category=Teens" className="nav-category-link">Teens</Link>
                <div className="mega-menu">
                  <div className="mega-menu-inner">
                    <div className="mega-menu-categories">
                      <div className="mega-menu-column">
                        <h4 className="mega-menu-heading">
                          <Link to="/shop?category=Teens">Boys</Link>
                        </h4>
                        <ul className="mega-menu-links">
                          <li><Link to="/shop?search=Teens">Blank T-shirt</Link></li>
                          <li><Link to="/shop?search=Teens">Panjabi</Link></li>
                          <li><Link to="/shop?search=Teens">Trouser</Link></li>
                          <li><Link to="/shop?search=Teens">Jacket</Link></li>
                        </ul>
                      </div>
                      <div className="mega-menu-column">
                        <h4 className="mega-menu-heading">
                          <Link to="/shop?category=Teens">Girls</Link>
                        </h4>
                        <ul className="mega-menu-links">
                          <li><Link to="/shop?search=Teens">Kurti & Tops</Link></li>
                          <li><Link to="/shop?search=Teens">Salwar Kameez</Link></li>
                          <li><Link to="/shop?search=Teens">Sweatshirt</Link></li>
                        </ul>
                      </div>
                    </div>

                    <div className="mega-menu-products">
                      <h4 className="mega-menu-products-heading">New Arrivals</h4>
                      <div className="mega-menu-products-grid">
                        <Link to="/shop?category=Teens" className="mega-menu-product-card">
                          <div className="mega-menu-product-image">
                            <img src="https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=150" alt="Teen" />
                          </div>
                          <div className="mega-menu-product-info">
                            <div className="mega-menu-product-title">Teen Girls Tunic</div>
                          </div>
                        </Link>
                      </div>
                    </div>

                    <div className="mega-menu-view-all">
                      <Link to="/shop?category=Teens">View All Teens →</Link>
                    </div>
                  </div>
                </div>
              </li>

              {/* Kids Category */}
              <li className="nav-category-item" data-category="kids">
                <Link to="/shop?category=Kids" className="nav-category-link">Kids</Link>
                <div className="mega-menu">
                  <div className="mega-menu-inner">
                    <div className="mega-menu-categories">
                      <div className="mega-menu-column">
                        <h4 className="mega-menu-heading">
                          <Link to="/shop?category=Kids">Boys</Link>
                        </h4>
                        <ul className="mega-menu-links">
                          <li><Link to="/shop?category=Kids">Polo T-shirt</Link></li>
                          <li><Link to="/shop?category=Kids">Shorts</Link></li>
                          <li><Link to="/shop?category=Kids">Combo Set</Link></li>
                        </ul>
                      </div>
                      <div className="mega-menu-column">
                        <h4 className="mega-menu-heading">
                          <Link to="/shop?category=Kids">Girls</Link>
                        </h4>
                        <ul className="mega-menu-links">
                          <li><Link to="/shop?category=Kids">Frock</Link></li>
                          <li><Link to="/shop?category=Kids">Skirt</Link></li>
                          <li><Link to="/shop?category=Kids">Trouser</Link></li>
                        </ul>
                      </div>
                    </div>

                    <div className="mega-menu-products">
                      <h4 className="mega-menu-products-heading">New Arrivals</h4>
                      <div className="mega-menu-products-grid">
                        <Link to="/shop?category=Kids" className="mega-menu-product-card">
                          <div className="mega-menu-product-image">
                            <img src="https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=150" alt="Kids Dress" />
                          </div>
                          <div className="mega-menu-product-info">
                            <div className="mega-menu-product-title">Kids Summer Dress</div>
                          </div>
                        </Link>
                      </div>
                    </div>

                    <div className="mega-menu-view-all">
                      <Link to="/shop?category=Kids">View All Kids →</Link>
                    </div>
                  </div>
                </div>
              </li>

              {/* Sports Category */}
              <li className="nav-category-item" data-category="sports">
                <Link to="/shop?category=Jersey" className="nav-category-link">Sports</Link>
                <div className="mega-menu">
                  <div className="mega-menu-inner">
                    <div className="mega-menu-categories">
                      <div className="mega-menu-column">
                        <h4 className="mega-menu-heading">
                          <Link to="/shop?category=Jersey">Sportswear</Link>
                        </h4>
                        <ul className="mega-menu-links">
                          <li><Link to="/shop?category=Jersey">Football Jersey</Link></li>
                          <li><Link to="/shop?category=Jersey">Sports T-shirt</Link></li>
                        </ul>
                      </div>
                    </div>

                    <div className="mega-menu-products">
                      <h4 className="mega-menu-products-heading">New Arrivals</h4>
                      <div className="mega-menu-products-grid">
                        <Link to="/shop?category=Jersey" className="mega-menu-product-card">
                          <div className="mega-menu-product-image">
                            <img src="https://images.unsplash.com/photo-1620987278429-ab178d6eb547?w=150" alt="Jersey" />
                          </div>
                          <div className="mega-menu-product-info">
                            <div className="mega-menu-product-title">Argentina Home Jersey</div>
                          </div>
                        </Link>
                        <Link to="/shop?category=Jersey" className="mega-menu-product-card">
                          <div className="mega-menu-product-image">
                            <img src="https://images.unsplash.com/photo-1518063319789-7217e6706b04?w=150" alt="Jersey" />
                          </div>
                          <div className="mega-menu-product-info">
                            <div className="mega-menu-product-title">Brazil Home Jersey</div>
                          </div>
                        </Link>
                      </div>
                    </div>

                    <div className="mega-menu-view-all">
                      <Link to="/shop?category=Jersey">View All Sports →</Link>
                    </div>
                  </div>
                </div>
              </li>

            </ul>
          </nav>

          {/* Search, User, and Cart Drawer trigger Actions */}
          <div className="navbar-actions">
            
            {/* Search Input Desktop */}
            <form onSubmit={handleSearchSubmit} className="navbar-search-form">
              <input
                type="text"
                placeholder="Search outfits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-button">
                <Search size={18} />
              </button>
            </form>

            {/* Auth Link dropdown */}
            {user ? (
              <div className="navbar-user-menu">
                <Link to="/profile" className="icon-button">
                  <User size={20} />
                </Link>
                <div className="dropdown-menu">
                  <div className="dropdown-header">Hi, {user.name}</div>
                  <Link to="/profile" className="dropdown-item">My Account</Link>
                  <button onClick={logout} className="dropdown-item logout-btn">Logout</button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="icon-button">
                <User size={20} />
              </Link>
            )}

            {/* Shopping Cart Drawer Trigger */}
            <button className="icon-button cart-trigger" onClick={() => setIsCartOpen(true)}>
              <ShoppingBag size={20} />
              {cartTotalItems > 0 && <span className="cart-badge">{cartTotalItems}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Responsive Navigation) */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="mobile-menu-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <span className="drawer-title">VelocityFit Menu</span>
              <button className="close-btn" onClick={() => setIsMobileMenuOpen(false)}><X size={24} /></button>
            </div>
            
            {/* Mobile Search */}
            <form onSubmit={handleSearchSubmit} className="mobile-search-form">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit"><Search size={18} /></button>
            </form>

            {/* Mobile Dropdown Category Accordion */}
            <nav className="mobile-nav-links">
              
              {/* Men Category Accordion */}
              <div className="mobile-category-accordion">
                <button onClick={() => toggleMobileCategory('men')} className="accordion-trigger">
                  Men <ChevronDown size={16} className={activeMobileCategory === 'men' ? 'rotate-icon' : ''} />
                </button>
                {activeMobileCategory === 'men' && (
                  <div className="accordion-content">
                    <Link to="/shop?category=Men" onClick={() => setIsMobileMenuOpen(false)}>All Men</Link>
                    <Link to="/shop?category=Polo" onClick={() => setIsMobileMenuOpen(false)}>Topwear (Polos)</Link>
                    <Link to="/shop?category=Pants" onClick={() => setIsMobileMenuOpen(false)}>Bottomwear (Chinos)</Link>
                    <Link to="/shop?category=Accessories" onClick={() => setIsMobileMenuOpen(false)}>Accessories</Link>
                  </div>
                )}
              </div>

              {/* Women Category Accordion */}
              <div className="mobile-category-accordion">
                <button onClick={() => toggleMobileCategory('women')} className="accordion-trigger">
                  Women <ChevronDown size={16} className={activeMobileCategory === 'women' ? 'rotate-icon' : ''} />
                </button>
                {activeMobileCategory === 'women' && (
                  <div className="accordion-content">
                    <Link to="/shop?category=Womens" onClick={() => setIsMobileMenuOpen(false)}>All Women</Link>
                    <Link to="/shop?search=Kurti" onClick={() => setIsMobileMenuOpen(false)}>Kurtis & Tops</Link>
                    <Link to="/shop?search=Salwar" onClick={() => setIsMobileMenuOpen(false)}>Salwar Kameez</Link>
                  </div>
                )}
              </div>

              {/* Teens Category Accordion */}
              <div className="mobile-category-accordion">
                <button onClick={() => toggleMobileCategory('teens')} className="accordion-trigger">
                  Teens <ChevronDown size={16} className={activeMobileCategory === 'teens' ? 'rotate-icon' : ''} />
                </button>
                {activeMobileCategory === 'teens' && (
                  <div className="accordion-content">
                    <Link to="/shop?category=Teens" onClick={() => setIsMobileMenuOpen(false)}>All Teens</Link>
                    <Link to="/shop?search=Teens" onClick={() => setIsMobileMenuOpen(false)}>Teens Collection</Link>
                  </div>
                )}
              </div>

              {/* Kids Category Accordion */}
              <div className="mobile-category-accordion">
                <button onClick={() => toggleMobileCategory('kids')} className="accordion-trigger">
                  Kids <ChevronDown size={16} className={activeMobileCategory === 'kids' ? 'rotate-icon' : ''} />
                </button>
                {activeMobileCategory === 'kids' && (
                  <div className="accordion-content">
                    <Link to="/shop?category=Kids" onClick={() => setIsMobileMenuOpen(false)}>All Kids</Link>
                    <Link to="/shop?category=Kids" onClick={() => setIsMobileMenuOpen(false)}>Kids Dresses</Link>
                  </div>
                )}
              </div>

              {/* Sports Category Accordion */}
              <div className="mobile-category-accordion">
                <button onClick={() => toggleMobileCategory('sports')} className="accordion-trigger">
                  Sports <ChevronDown size={16} className={activeMobileCategory === 'sports' ? 'rotate-icon' : ''} />
                </button>
                {activeMobileCategory === 'sports' && (
                  <div className="accordion-content">
                    <Link to="/shop?category=Jersey" onClick={() => setIsMobileMenuOpen(false)}>Official Jerseys</Link>
                  </div>
                )}
              </div>

              <hr className="mobile-divider" />

              <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)}>Shop All Outfits</Link>

              {user ? (
                <>
                  <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)}>My Account</Link>
                  <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="mobile-logout-btn">Logout</button>
                </>
              ) : (
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>Login / Register</Link>
              )}
            </nav>
          </div>
        </div>
      )}

      {/* Slide-out Cart Drawer */}
      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <span className="drawer-title">Shopping Cart ({cartTotalItems})</span>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}><X size={24} /></button>
            </div>

            <div className="cart-items-container">
              {cart.length === 0 ? (
                <div className="empty-cart-message">
                  <ShoppingBag size={48} className="empty-cart-icon" />
                  <p>Your cart is empty</p>
                  <Link to="/shop" className="btn btn-primary" onClick={() => setIsCartOpen(false)}>Shop Our Collection</Link>
                </div>
              ) : (
                cart.map((item) => {
                  const price = item.product.discountPrice !== undefined ? item.product.discountPrice : item.product.price;
                  return (
                    <div key={item.id} className="cart-item">
                      <img src={item.product.images[0]} alt={item.product.title} className="cart-item-image" />
                      <div className="cart-item-details">
                        <Link to={`/product/${item.product._id}`} onClick={() => setIsCartOpen(false)} className="cart-item-title">
                          {item.product.title}
                        </Link>
                        <div className="cart-item-options">
                          {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                          {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                        </div>
                        <div className="cart-item-price-row">
                          <span className="cart-item-price">৳{price}</span>
                          <div className="quantity-controls">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                              <Minus size={14} />
                            </button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                      <button className="remove-item-btn" onClick={() => removeFromCart(item.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-subtotal-row">
                  <span>Subtotal</span>
                  <span>৳{cartSubtotal}</span>
                </div>
                <p className="cart-shipping-note">Shipping & taxes calculated at checkout.</p>
                <Link to="/checkout" className="btn btn-primary checkout-btn" onClick={() => setIsCartOpen(false)}>
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
