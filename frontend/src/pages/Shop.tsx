import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Eye } from 'lucide-react';
import './Shop.css';

interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  discountPrice?: number;
  images: string[];
  category: string;
  sizes: string[];
  colors: string[];
  stock: number;
}

// Fallback products for mock client mode
const MOCK_PRODUCTS: Product[] = [
  {
    _id: 'arg-jersey-101',
    title: 'Argentina 3-Star Home Jersey 2026',
    description: 'Official replica home jersey of the Argentina national football team with 3 stars. Breathe-tech fabric.',
    price: 1500,
    discountPrice: 1200,
    images: ['https://images.unsplash.com/photo-1620987278429-ab178d6eb547?w=600&auto=format&fit=crop&q=60'],
    category: 'Jersey',
    sizes: ['M', 'L', 'XL'],
    colors: ['Sky Blue/White'],
    stock: 20
  },
  {
    _id: 'bra-jersey-102',
    title: 'Brazil Home Jersey 2026',
    description: 'Classic yellow and green home jersey representing the Seleção. Premium sweat-wicking material.',
    price: 1500,
    discountPrice: 1200,
    images: ['https://images.unsplash.com/photo-1518063319789-7217e6706b04?w=600&auto=format&fit=crop&q=60'],
    category: 'Jersey',
    sizes: ['M', 'L', 'XL'],
    colors: ['Yellow'],
    stock: 15
  },
  {
    _id: 'ger-jersey-103',
    title: 'Germany Training Jersey 2026',
    description: 'German national team training jersey in sleek black and red accenting.',
    price: 1600,
    discountPrice: 1350,
    images: ['https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=60'],
    category: 'Jersey',
    sizes: ['M', 'L'],
    colors: ['Black'],
    stock: 10
  },
  {
    _id: 'pine-polo-104',
    title: 'Classic Pine Green Polo Shirt',
    description: 'Premium cotton pique knit polo shirt featuring a classic structured collar and ribbed cuffs.',
    price: 1200,
    discountPrice: 990,
    images: ['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&auto=format&fit=crop&q=60'],
    category: 'Polo',
    sizes: ['S', 'M', 'L'],
    colors: ['Pine Green'],
    stock: 50
  },
  {
    _id: 'striped-polo-105',
    title: 'Retro Striped Polo T-Shirt',
    description: 'Engineered multi-colored horizontal stripes on soft combed cotton fabric. Relaxed fit.',
    price: 1300,
    discountPrice: 1100,
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop&q=60'],
    category: 'Polo',
    sizes: ['M', 'L', 'XL'],
    colors: ['Navy/White Striped'],
    stock: 30
  },
  {
    _id: 'maroon-polo-106',
    title: 'Maroon Textured Knit Polo',
    description: 'Sophisticated textured knit structure, contrasting tipping on collar and sleeves.',
    price: 1400,
    discountPrice: 1250,
    images: ['https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=600&auto=format&fit=crop&q=60'],
    category: 'Polo',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Maroon'],
    stock: 25
  },
  {
    _id: 'chino-olive-107',
    title: 'Slim Fit Cotton Chinos - Olive Green',
    description: 'Tailored slim-fit chinos crafted from stretchable cotton twill. Comfortable and lightweight.',
    price: 1800,
    discountPrice: 1490,
    images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=60'],
    category: 'Pants',
    sizes: ['32', '34', '36'],
    colors: ['Olive Green'],
    stock: 12
  },
  {
    _id: 'chino-khaki-108',
    title: 'Classic Khaki Smart Trousers',
    description: 'Versatile smart chinos suitable for both office wear and casual weekends.',
    price: 1800,
    discountPrice: 1490,
    images: ['https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&auto=format&fit=crop&q=60'],
    category: 'Pants',
    sizes: ['30', '32', '34'],
    colors: ['Khaki'],
    stock: 18
  },
  {
    _id: 'denim-blue-109',
    title: 'Premium Raw Indigo Denim Jeans',
    description: 'Heavyweight indigo denim with a subtle wash and whiskers. Classic five-pocket setup.',
    price: 2200,
    discountPrice: 1890,
    images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop&q=60'],
    category: 'Pants',
    sizes: ['32', '34', '36'],
    colors: ['Indigo Blue'],
    stock: 15
  },
  {
    _id: 'leather-belt-110',
    title: 'Handcrafted Premium Leather Belt',
    description: 'Genuine full-grain leather belt with a solid antique-brass finished buckle. Adjustable sizing.',
    price: 950,
    discountPrice: 850,
    images: ['https://images.unsplash.com/photo-1624222247344-550fb8ecf7db?w=600&auto=format&fit=crop&q=60'],
    category: 'Accessories',
    sizes: ['One Size'],
    colors: ['Tan Brown'],
    stock: 80
  },
  {
    _id: 'kids-dress-111',
    title: 'Kids Pastel Pink Summer Dress',
    description: 'Breathable lightweight organic cotton dress with ruffle details. Comfortable elastic waist.',
    price: 990,
    discountPrice: 790,
    images: ['https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=600&auto=format&fit=crop&q=60'],
    category: 'Kids',
    sizes: ['2-3 Years', '3-4 Years'],
    colors: ['Pastel Pink'],
    stock: 25
  }
];

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');
  
  const categoryFilter = searchParams.get('category') || '';
  const searchFilter = searchParams.get('search') || '';
  
  const { addToCart } = useCart();
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (categoryFilter) queryParams.append('category', categoryFilter);
        if (searchFilter) queryParams.append('search', searchFilter);
        queryParams.append('sort', sortBy);

        const response = await fetch(`${API_URL}/products?${queryParams.toString()}`);
        if (response.ok) {
          const data = await response.json();
          setProducts(data);
        } else {
          throw new Error('Non-ok response');
        }
      } catch (error) {
        console.log('Backend offline or error fetching products, running client side filters');
        // Run client side filters on mock dataset
        let filtered = [...MOCK_PRODUCTS];
        if (categoryFilter) {
          filtered = filtered.filter(p => p.category.toLowerCase() === categoryFilter.toLowerCase());
        }
        if (searchFilter) {
          filtered = filtered.filter(p => 
            p.title.toLowerCase().includes(searchFilter.toLowerCase()) || 
            p.description.toLowerCase().includes(searchFilter.toLowerCase())
          );
        }
        
        // Sorting logic
        if (sortBy === 'price-low-high') {
          filtered.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
        } else if (sortBy === 'price-high-low') {
          filtered.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
        }
        
        setProducts(filtered);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryFilter, searchFilter, sortBy]);

  const handleCategorySelect = (category: string) => {
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  const handleQuickAdd = (product: Product) => {
    addToCart(
      {
        _id: product._id,
        title: product.title,
        price: product.price,
        discountPrice: product.discountPrice,
        images: product.images,
        category: product.category,
      },
      1,
      product.sizes[0] || 'M',
      product.colors[0] || 'Default'
    );
    alert(`${product.title} added to cart!`);
  };

  return (
    <div className="shop-page container">
      {/* Title */}
      <div className="shop-header">
        <h1 className="shop-title">
          {categoryFilter ? `${categoryFilter} Collection` : 'All Outfits'}
        </h1>
        {searchFilter && <p className="search-result-note">Showing results for "{searchFilter}"</p>}
      </div>

      <div className="shop-layout">
        {/* Sidebar Filters */}
        <aside className="shop-sidebar">
          <div className="filter-group">
            <h3>Categories</h3>
            <ul className="category-filter-list">
              <li>
                <button 
                  className={categoryFilter === '' ? 'active' : ''} 
                  onClick={() => handleCategorySelect('')}
                >
                  All Products
                </button>
              </li>
              <li>
                <button 
                  className={categoryFilter === 'Jersey' ? 'active' : ''} 
                  onClick={() => handleCategorySelect('Jersey')}
                >
                  Official Jerseys
                </button>
              </li>
              <li>
                <button 
                  className={categoryFilter === 'Polo' ? 'active' : ''} 
                  onClick={() => handleCategorySelect('Polo')}
                >
                  Premium Polos
                </button>
              </li>
              <li>
                <button 
                  className={categoryFilter === 'Pants' ? 'active' : ''} 
                  onClick={() => handleCategorySelect('Pants')}
                >
                  Chinos & Pants
                </button>
              </li>
              <li>
                <button 
                  className={categoryFilter === 'Kids' ? 'active' : ''} 
                  onClick={() => handleCategorySelect('Kids')}
                >
                  Kids Collection
                </button>
              </li>
              <li>
                <button 
                  className={categoryFilter === 'Accessories' ? 'active' : ''} 
                  onClick={() => handleCategorySelect('Accessories')}
                >
                  Accessories
                </button>
              </li>
            </ul>
          </div>
        </aside>

        {/* Product Grid Area */}
        <main className="shop-main">
          {/* Controls Bar */}
          <div className="shop-controls">
            <div className="product-count">
              Found <strong>{products.length}</strong> items
            </div>
            <div className="sort-group">
              <label htmlFor="sort-select">Sort by:</label>
              <select 
                id="sort-select" 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Grid listing */}
          {loading ? (
            <div className="shop-loading flex-center">
              <div className="spinner"></div>
              <span>Fetching outfits...</span>
            </div>
          ) : products.length === 0 ? (
            <div className="no-products flex-center">
              <h3>No products found</h3>
              <p>Try clearing filters or checking other categories.</p>
              <button className="btn btn-primary" onClick={() => handleCategorySelect('')}>Clear Filters</button>
            </div>
          ) : (
            <div className="grid-products">
              {products.map((product) => {
                const hasDiscount = product.discountPrice !== undefined;
                return (
                  <div key={product._id} className="product-card hover-lift">
                    <div className="product-card-image-wrapper">
                      <img src={product.images[0]} alt={product.title} className="product-card-image" />
                      {hasDiscount && <span className="product-tag discount-tag">Sale</span>}
                      <div className="product-card-actions">
                        <button className="card-action-btn" onClick={() => handleQuickAdd(product)} title="Add to Cart">
                          <ShoppingCart size={18} />
                        </button>
                        <Link to={`/product/${product._id}`} className="card-action-btn" title="View Details">
                          <Eye size={18} />
                        </Link>
                      </div>
                    </div>
                    <div className="product-card-info">
                      <span className="product-card-category">{product.category}</span>
                      <Link to={`/product/${product._id}`} className="product-card-title">
                        {product.title}
                      </Link>
                      <div className="product-card-price-row">
                        {hasDiscount ? (
                          <>
                            <span className="product-price current-price">৳{product.discountPrice}</span>
                            <span className="product-price old-price">৳{product.price}</span>
                          </>
                        ) : (
                          <span className="product-price">৳{product.price}</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
