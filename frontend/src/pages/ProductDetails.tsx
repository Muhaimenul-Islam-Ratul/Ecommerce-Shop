import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBag, ChevronLeft, Plus, Minus, Check, Star } from 'lucide-react';
import './ProductDetails.css';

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

// Client fallbacks for mock presentation
const FALLBACK_PRODUCTS: Product[] = [
  {
    _id: 'arg-jersey-101',
    title: 'Argentina 3-Star Home Jersey 2026',
    description: 'Official replica home jersey of the Argentina national football team with 3 stars. Breathe-tech fabric for ultimate ventilation and sweat-wicking structure.',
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
    description: 'Classic yellow and green home jersey representing the Seleção. Premium sweat-wicking material. Features standard embroidered country Crest.',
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
    description: 'German national team training jersey in sleek black and red accenting. Durable, flexible material for matches.',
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
    description: 'Premium cotton pique knit polo shirt featuring a classic structured collar, 2-button placket, and ribbed cuffs. Looks premium in casual outings.',
    price: 1200,
    discountPrice: 990,
    images: ['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&auto=format&fit=crop&q=60'],
    category: 'Polo',
    sizes: ['S', 'M', 'L'],
    colors: ['Pine Green', 'Navy Blue', 'Burgundy'],
    stock: 50
  },
  {
    _id: 'striped-polo-105',
    title: 'Retro Striped Polo T-Shirt',
    description: 'Engineered multi-colored horizontal stripes on soft combed cotton fabric. Relaxed fit design.',
    price: 1300,
    discountPrice: 1100,
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop&q=60'],
    category: 'Polo',
    sizes: ['M', 'L', 'XL'],
    colors: ['Navy/White Striped'],
    stock: 30
  },
  {
    _id: 'chino-olive-107',
    title: 'Slim Fit Cotton Chinos - Olive Green',
    description: 'Tailored slim-fit chinos crafted from stretchable cotton twill. Extremely comfortable, featuring a clean front styling.',
    price: 1800,
    discountPrice: 1490,
    images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=60'],
    category: 'Pants',
    sizes: ['32', '34', '36'],
    colors: ['Olive Green', 'Khaki'],
    stock: 12
  },
  {
    _id: 'leather-belt-110',
    title: 'Handcrafted Premium Leather Belt',
    description: 'Genuine full-grain leather belt with a solid antique-brass finished buckle. Adjustable sizing with clean edge details.',
    price: 950,
    discountPrice: 850,
    images: ['https://images.unsplash.com/photo-1624222247344-550fb8ecf7db?w=600&auto=format&fit=crop&q=60'],
    category: 'Accessories',
    sizes: ['One Size'],
    colors: ['Tan Brown', 'Black'],
    stock: 80
  }
];

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    const fetchProductDetails = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${API_URL}/products/${id}`);
        if (response.ok) {
          const data = await response.json();
          setProduct(data);
          // Set initial selectors
          if (data.sizes?.length > 0) setSelectedSize(data.sizes[0]);
          if (data.colors?.length > 0) setSelectedColor(data.colors[0]);
        } else {
          throw new Error('Details fetch failed');
        }
      } catch (error) {
        console.log('Backend offline or details failure, using client mock dataset lookup');
        const found = FALLBACK_PRODUCTS.find(p => p._id === id);
        if (found) {
          setProduct(found);
          if (found.sizes?.length > 0) setSelectedSize(found.sizes[0]);
          if (found.colors?.length > 0) setSelectedColor(found.colors[0]);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  const handleQuantityChange = (val: number) => {
    if (val < 1) return;
    if (product && val > product.stock) return;
    setQuantity(val);
  };

  const handleAddToCart = () => {
    if (!product) return;

    addToCart(
      {
        _id: product._id,
        title: product.title,
        price: product.price,
        discountPrice: product.discountPrice,
        images: product.images,
        category: product.category,
      },
      quantity,
      selectedSize,
      selectedColor
    );

    alert(`Added ${quantity} x ${product.title} (Size: ${selectedSize}, Color: ${selectedColor}) to cart!`);
  };

  if (loading) {
    return (
      <div className="product-details-loading flex-center">
        <div className="spinner"></div>
        <span>Loading details...</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-details-error container flex-center">
        <h2>Product not found</h2>
        <Link to="/shop" className="btn btn-primary">Return to Shop</Link>
      </div>
    );
  }

  const hasDiscount = product.discountPrice !== undefined;

  return (
    <div className="product-details-page container">
      {/* Back button */}
      <button className="back-link-btn" onClick={() => navigate(-1)}>
        <ChevronLeft size={16} /> Back
      </button>

      <div className="product-details-layout">
        {/* Left Side: Images */}
        <div className="product-gallery-container">
          <div className="main-image-wrapper">
            <img 
              src={product.images[activeImageIndex]} 
              alt={product.title} 
              className="details-main-image" 
            />
            {hasDiscount && <span className="product-tag discount-tag">Sale</span>}
          </div>
          
          {product.images.length > 1 && (
            <div className="thumbnail-list">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  className={`thumbnail-btn ${idx === activeImageIndex ? 'active' : ''}`}
                  onClick={() => setActiveImageIndex(idx)}
                >
                  <img src={img} alt={`${product.title} thumbnail ${idx}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Details Info */}
        <div className="product-info-container">
          <span className="details-category">{product.category}</span>
          <h1 className="details-title">{product.title}</h1>
          
          {/* Review Stars */}
          <div className="reviews-row">
            <div className="stars">
              <Star size={16} fill="var(--accent)" stroke="var(--accent)" />
              <Star size={16} fill="var(--accent)" stroke="var(--accent)" />
              <Star size={16} fill="var(--accent)" stroke="var(--accent)" />
              <Star size={16} fill="var(--accent)" stroke="var(--accent)" />
              <Star size={16} fill="none" stroke="var(--text-muted)" />
            </div>
            <span>(12 customer reviews)</span>
          </div>

          {/* Price */}
          <div className="details-price-row">
            {hasDiscount ? (
              <>
                <span className="details-current-price">৳{product.discountPrice}</span>
                <span className="details-old-price">৳{product.price}</span>
                <span className="discount-percentage">
                  {Math.round(((product.price - (product.discountPrice || 0)) / product.price) * 100)}% OFF
                </span>
              </>
            ) : (
              <span className="details-current-price">৳{product.price}</span>
            )}
          </div>

          <p className="details-description">{product.description}</p>

          <hr className="divider" />

          {/* Color Selector */}
          {product.colors.length > 0 && (
            <div className="selector-group">
              <h3>Select Color: <span>{selectedColor}</span></h3>
              <div className="color-btn-list">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    className={`color-selection-btn ${color === selectedColor ? 'active' : ''}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                    {color === selectedColor && <Check size={12} className="check-icon" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {product.sizes.length > 0 && (
            <div className="selector-group">
              <div className="selector-header-row">
                <h3>Select Size: <span>{selectedSize}</span></h3>
                <Link to="/size-guide" className="size-guide-link">Size Guide</Link>
              </div>
              <div className="size-btn-list">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-selection-btn ${size === selectedSize ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Buy button */}
          <div className="purchase-controls-row">
            <div className="quantity-selector-box">
              <button onClick={() => handleQuantityChange(quantity - 1)} disabled={quantity <= 1}>
                <Minus size={16} />
              </button>
              <span>{quantity}</span>
              <button onClick={() => handleQuantityChange(quantity + 1)} disabled={quantity >= product.stock}>
                <Plus size={16} />
              </button>
            </div>

            <button 
              className="btn btn-primary add-to-cart-large-btn"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <ShoppingBag size={20} />
              {product.stock === 0 ? 'Out of Stock' : 'Add to Shopping Cart'}
            </button>
          </div>

          {/* Stock info */}
          <div className="stock-info-row">
            <span className={`stock-status ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
              ● {product.stock > 0 ? `In Stock (${product.stock} items left)` : 'Out of Stock'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
