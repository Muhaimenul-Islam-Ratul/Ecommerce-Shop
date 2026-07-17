import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Eye, ArrowRight } from 'lucide-react';
import './Home.css';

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

// Fallback products matching our seeded data in case backend is offline
const FALLBACK_PRODUCTS: Product[] = [
  {
    _id: 'arg-jersey-123',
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
    _id: 'bra-jersey-456',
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
    _id: 'pine-polo-789',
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
    _id: 'striped-polo-101',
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
    _id: 'chino-olive-202',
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
    _id: 'leather-belt-303',
    title: 'Handcrafted Premium Leather Belt',
    description: 'Genuine full-grain leather belt with a solid antique-brass finished buckle. Adjustable sizing.',
    price: 950,
    discountPrice: 850,
    images: ['https://images.unsplash.com/photo-1624222247344-550fb8ecf7db?w=600&auto=format&fit=crop&q=60'],
    category: 'Accessories',
    sizes: ['One Size'],
    colors: ['Tan Brown'],
    stock: 80
  }
];

const COLLECTION_ITEMS = [
  { title: 'Half-Sleeve T-shirt', path: '/shop?search=Half Sleeve T-shirt', img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300' },
  { title: 'Designer Short Sleeve', path: '/shop?search=Designer', img: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=300' },
  { title: 'Sports T-shirt', path: '/shop?category=Jersey', img: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=300' },
  { title: 'Polo', path: '/shop?category=Polo', img: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=300' },
  { title: 'Cut & Stitch Polo', path: '/shop?category=Polo', img: 'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=300' },
  { title: 'Half Sleeve Raglan', path: '/shop?search=Raglan', img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=300' },
  { title: 'Half Sleeve Blanks', path: '/shop?search=Blank', img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300' },
  { title: 'Designer Full Sleeve', path: '/shop?search=Full Sleeve', img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=300' },
  { title: 'Full Sleeve Raglan', path: '/shop?search=Raglan', img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=300' },
  { title: 'Full Sleeve Blanks', path: '/shop?search=Blank', img: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300' },
  { title: 'Football Jerseys', path: '/shop?category=Jersey', img: 'https://images.unsplash.com/photo-1620987278429-ab178d6eb547?w=300' },
  { title: 'Hoodie', path: '/shop?search=Hoodie', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300' },
  { title: 'Jacket', path: '/shop?search=Jacket', img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300' },
  { title: 'Mens Shorts', path: '/shop?search=Shorts', img: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300' },
  { title: 'Mens Trousers', path: '/shop?category=Pants', img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=300' },
  { title: 'Track Pants', path: '/shop?search=Trouser', img: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=300' },
  { title: 'Mens Undergarments', path: '/shop?search=Underwear', img: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=300' },
  { title: 'Womens T-shirt', path: '/shop?category=Womens', img: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300' },
  { title: 'Womens Trendy Pajamas', path: '/shop?category=Womens', img: 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=300' },
  { title: 'Kids Polo', path: '/shop?category=Kids', img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=300' },
  { title: 'Kids Half Sleeve T-shirt', path: '/shop?category=Kids', img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=300' },
  { title: 'Kids Half-Sleeve Blanks', path: '/shop?category=Kids', img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=300' },
  { title: 'Kids Maggie T-shirt', path: '/shop?category=Kids', img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=300' },
  { title: 'Kids Full Sleeve T-shirt', path: '/shop?category=Kids', img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=300' },
  { title: 'Kids Trousers', path: '/shop?category=Kids', img: 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=300' },
  { title: 'Kids Shorts', path: '/shop?category=Kids', img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=300' },
  { title: 'Premium Cloth Masks', path: '/shop?search=Mask', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300' },
  { title: 'Designer Edition Masks', path: '/shop?search=Mask', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300' },
  { title: 'Kids Edition Masks', path: '/shop?search=Mask', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300' },
  { title: 'Premium Antibacterial Socks', path: '/shop?search=Socks', img: 'https://images.unsplash.com/photo-1582966772680-860e372bb558?w=300' }
];

const POLO_PRODUCTS_DATA = [
  {
    _id: 'polo-maroon-72120',
    title: 'Premium Double PK Cotton Polo - Maroon',
    price: 1290,
    discountPrice: 1090,
    images: ['https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=400'],
    category: 'Polo'
  },
  {
    _id: 'polo-eminent-73419',
    title: 'Premium Designer Edition Double PK Cotton Polo - Eminent',
    price: 1490,
    discountPrice: 1140,
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400'],
    category: 'Polo'
  },
  {
    _id: 'polo-marooned-73081',
    title: 'Premium Designer Edition Double PK Cotton Polo - Marooned',
    price: 1490,
    discountPrice: 1140,
    images: ['https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=400'],
    category: 'Polo'
  },
  {
    _id: 'polo-phenomenal-73519',
    title: 'Premium Designer Edition Double PK Cotton Polo - Phenomenal',
    price: 1490,
    discountPrice: 1140,
    images: ['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400'],
    category: 'Polo'
  },
  {
    _id: 'polo-olive-71909',
    title: 'Single Jersey Knitted Cotton Polo - Olive',
    price: 980,
    discountPrice: 750,
    images: ['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400'],
    category: 'Polo'
  },
  {
    _id: 'polo-nile-blue-72864',
    title: 'Premium Double PK Cotton Polo - Nile Blue',
    price: 1290,
    discountPrice: 1090,
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400'],
    category: 'Polo'
  },
  {
    _id: 'polo-dynasty-74115',
    title: 'Mens Premium Platinum Polo - Dynasty',
    price: 1290,
    discountPrice: 990,
    images: ['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400'],
    category: 'Polo'
  },
  {
    _id: 'polo-pinnacle-74114',
    title: 'Mens Premium Platinum Polo - Pinnacle',
    price: 1290,
    discountPrice: 990,
    images: ['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400'],
    category: 'Polo',
    isLast: true
  }
];

const KURTI_PRODUCTS_DATA = [
  {
    _id: 'kurti-yasharna-73933',
    title: 'Womens Premium Kurti - Yasharna',
    price: 2400,
    discountPrice: 1440,
    images: ['https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=400'],
    category: 'Womens'
  },
  {
    _id: 'kurti-petalroot-73753',
    title: 'Womens Premium Kurti - Petalroot',
    price: 2300,
    discountPrice: 1990,
    images: ['https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=400'],
    category: 'Womens'
  },
  {
    _id: 'tops-liora-73121',
    title: "Teen's Premium Tops - Liora",
    price: 1800,
    discountPrice: 1490,
    images: ['https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=400'],
    category: 'Teens'
  },
  {
    _id: 'tops-nehir-73244',
    title: 'Teen Premium Tops - Nehir',
    price: 1500,
    discountPrice: 1150,
    images: ['https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=400'],
    category: 'Teens'
  },
  {
    _id: 'tops-vivia-73122',
    title: "Teen's Premium Tops - Vivia",
    price: 1500,
    discountPrice: 1250,
    images: ['https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=400'],
    category: 'Teens'
  },
  {
    _id: 'kurti-tarhina-73946',
    title: 'Womens Premium Kurti - Tarhina',
    price: 1900,
    discountPrice: 1490,
    images: ['https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=400'],
    category: 'Womens'
  },
  {
    _id: 'kurti-sylis-74063',
    title: 'Womens Premium Kurti - Sylis',
    price: 1500,
    discountPrice: 990,
    images: ['https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=400'],
    category: 'Womens'
  },
  {
    _id: 'kurti-petra-74061',
    title: 'Womens Premium Kurti - Petra',
    price: 1800,
    discountPrice: 1290,
    images: ['https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=400'],
    category: 'Womens',
    isLast: true
  }
];

const PANJABI_PRODUCTS_DATA = [
  {
    _id: 'panjabi-isfahan-73875',
    title: 'Mens Premium Panjabi - Isfahan',
    price: 5800,
    discountPrice: 4390,
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400'],
    category: 'Panjabi'
  },
  {
    _id: 'panjabi-urdiaan-74012',
    title: 'Mens Premium Panjabi - Urdiaan',
    price: 3800,
    discountPrice: 2990,
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400'],
    category: 'Panjabi'
  },
  {
    _id: 'panjabi-fiddah-74046',
    title: 'Mens Premium Panjabi - Fiddah',
    price: 3500,
    discountPrice: 2890,
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400'],
    category: 'Panjabi'
  },
  {
    _id: 'panjabi-harzan-74022',
    title: 'Mens Premium Panjabi - Harzan',
    price: 4000,
    discountPrice: 3390,
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400'],
    category: 'Panjabi'
  },
  {
    _id: 'panjabi-sharafat-73978',
    title: 'Mens Premium Panjabi - Sharafat',
    price: 2300,
    discountPrice: 1790,
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400'],
    category: 'Panjabi'
  },
  {
    _id: 'panjabi-kartish-74024',
    title: 'Mens Premium Panjabi - Kartish',
    price: 5600,
    discountPrice: 3990,
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400'],
    category: 'Panjabi'
  },
  {
    _id: 'panjabi-kardeed-73942',
    title: 'Mens Premium Panjabi - Kardeed',
    price: 4500,
    discountPrice: 3390,
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400'],
    category: 'Panjabi'
  },
  {
    _id: 'panjabi-ezhar-74072',
    title: 'Mens Premium Panjabi - Ezhar',
    price: 4800,
    discountPrice: 3550,
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400'],
    category: 'Panjabi',
    isLast: true
  }
];

export const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>(FALLBACK_PRODUCTS);
  const { addToCart } = useCart();
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await fetch(`${API_URL}/products?isFeatured=true&limit=6`);
        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            setFeaturedProducts(data);
          }
        }
      } catch (error) {
        console.log('Backend offline or error fetching products, using client fallback dataset');
      }
    };
    fetchFeatured();
  }, []);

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
    <div className="home-page">
      {/* Hero Banner Slider */}
      <section className="hero-banner">
        <div className="hero-overlay"></div>
        <img 
          src="/banner-jersey.jpg" 
          alt="Official Jersey Banner" 
          className="hero-background-img"
        />
        <div className="container hero-container-flex">
          <div className="hero-content">
            <span className="hero-tag">NEW DROP 2026</span>
            <h1 className="hero-title">OFFICIAL ATHLETIC JERSEYS</h1>
            <p className="hero-subtitle">Celebrate the passion of the game with our premium quality football replicas and player editions.</p>
            <div className="hero-cta-row">
              <Link to="/shop?category=Jersey" className="btn btn-primary">Shop Jersey Collection</Link>
              <Link to="/shop" className="btn btn-outline hero-btn-outline">Explore All</Link>
            </div>
          </div>
        </div>
      </section>


      {/* Grid Collections Section (Myntra-style) */}
      <section className="flex-collections-section container">
        <h2 className="section-title">Explore Our Collections</h2>
        <div className="home-element">
          <div className="flex-cat-grid">
            {COLLECTION_ITEMS.map((item, idx) => (
              <div key={idx} className="flex-cat-block hover-lift">
                <div className="flex-cat-img loaded">
                  <Link to={item.path} className="loaded image-loaded">
                    <img className="loaded" src={item.img} alt={item.title} loading="lazy" />
                  </Link>
                  <div className="flex-cat-button">
                    <Link to={item.path}>{item.title}</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jersey Editions Split Promo Banner Section */}
      <section className="jersey-editions-section container">
        <div className="home-element">
          <div className="jersey-editions-grid">
            <div className="jersey-edition-card hover-lift">
              <Link className="product-link" to="/shop?search=player&category=Jersey">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800" alt="Official Player Edition" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Official Player Edition
                </div>
              </Link>
            </div>
            <div className="jersey-edition-card hover-lift">
              <Link className="product-link" to="/shop?search=fan&category=Jersey">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1518063319789-7217e6706b04?w=800" alt="Fan Edition" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Fan Edition
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Short Sleeve Editions Triple Banner Section */}
      <section className="short-sleeve-editions-section container">
        <div className="home-element">
          <div className="sleeve-editions-grid">
            <div className="sleeve-edition-card hover-lift">
              <Link className="product-link" to="/shop?search=Printed">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500" alt="Printed Short Sleeve" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Printed Short Sleeve
                </div>
              </Link>
            </div>
            <div className="sleeve-edition-card hover-lift">
              <Link className="product-link" to="/shop?search=Designer">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500" alt="Designer Edition" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Designer Edition
                </div>
              </Link>
            </div>
            <div className="sleeve-edition-card hover-lift">
              <Link className="product-link" to="/shop?search=Blank">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500" alt="Short Sleeve Blanks" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Short Sleeve Blanks
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Sleeve Editions Triple Banner Section */}
      <section className="short-sleeve-editions-section container" style={{ paddingTop: '0' }}>
        <div className="home-element">
          <div className="sleeve-editions-grid">
            <div className="sleeve-edition-card hover-lift">
              <Link className="product-link" to="/shop?search=Drop Shoulder">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500" alt="Drop Shoulder" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Drop Shoulder
                </div>
              </Link>
            </div>
            <div className="sleeve-edition-card hover-lift">
              <Link className="product-link" to="/shop?search=Full Sleeve">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500" alt="Full Sleeve" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Full Sleeve
                </div>
              </Link>
            </div>
            <div className="sleeve-edition-card hover-lift">
              <Link className="product-link" to="/shop?category=Womens">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500" alt="Women's T-shirt" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Women's T-shirt
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Comfort Statement Section */}
      <section className="brand-comfort-section container">
        <div className="home-element">
          <div className="row comfort-flex">
            <div className="comfort-text-column">
              <div className="comfort-box">
                <div className="comfort-heading">
                  VelocityFit <ArrowRight size={18} className="arrow-icon-green" />
                </div>
                <div className="comfort-subheading">
                  Because comfort and confidence go hand in hand.
                </div>
                <p className="comfort-description">
                  We focus on carefully selecting the best clothing that is comfortable, looks great, and makes you confident.
                  Apart from the fabric, design and fit, we go through strict quality control parameters to give you what you truly deserve.
                  The power of a good outfit is how it can influence your perception of yourself.
                </p>
              </div>
            </div>
            <div className="comfort-image-column hover-lift">
              <Link className="product-link" to="/shop">
                <div className="comfort-image-wrapper">
                  <img src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600" alt="Comfort Styling" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category Polo Showcase Grid (Mixed category and products) */}
      <section className="polo-showcase-section container">
        <div className="home-element">
          <div className="polo-mixed-grid">
            
            {/* Left Big Category Banner */}
            <div className="polo-category-banner hover-lift">
              <Link className="product-link" to="/shop?category=Polo">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=600" alt="Designer Polo" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Designer Polo
                </div>
              </Link>
            </div>

            {/* Right Products list */}
            {POLO_PRODUCTS_DATA.map((prod) => (
              <div key={prod._id} className="polo-product-card hover-lift">
                <Link className="product-link" to={`/shop?category=Polo`}>
                  <div className="home-product image-loaded loaded">
                    <div className="polo-image-wrapper">
                      <img className="loaded" src={prod.images[0]} alt={prod.title} loading="lazy" />
                      
                      {/* View More overlay for the last item */}
                      {prod.isLast && (
                        <div className="hot-container-link-overlay">
                          <div className="hot-image-title">
                            <span>View</span>
                            <span>More</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="product-info">
                      <div className="product-name">{prod.title}</div>
                    </div>
                    <div className="product-price">
                      <div>
                        <strong>৳ {prod.discountPrice}.00</strong>
                        {' '}<s>৳ {prod.price}.00</s>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Category Kurti Showcase Grid (Mixed category and products) */}
      <section className="polo-showcase-section container" style={{ paddingTop: '0' }}>
        <div className="home-element">
          <div className="polo-mixed-grid">
            
            {/* Left Big Category Banner */}
            <div className="polo-category-banner hover-lift">
              <Link className="product-link" to="/shop?category=Womens">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=600" alt="Kurti, Tunic & Tops" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Kurti, Tunic & Tops
                </div>
              </Link>
            </div>

            {/* Right Products list */}
            {KURTI_PRODUCTS_DATA.map((prod) => (
              <div key={prod._id} className="polo-product-card hover-lift">
                <Link className="product-link" to={`/shop?category=Womens`}>
                  <div className="home-product image-loaded loaded">
                    <div className="polo-image-wrapper">
                      <img className="loaded" src={prod.images[0]} alt={prod.title} loading="lazy" />
                      
                      {/* View More overlay for the last item */}
                      {prod.isLast && (
                        <div className="hot-container-link-overlay">
                          <div className="hot-image-title">
                            <span>View</span>
                            <span>More</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="product-info">
                      <div className="product-name">{prod.title}</div>
                    </div>
                    <div className="product-price">
                      <div>
                        <strong>৳ {prod.discountPrice}.00</strong>
                        {' '}<s>৳ {prod.price}.00</s>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Polo Editions Triple Banner Section */}
      <section className="short-sleeve-editions-section container">
        <div className="home-element">
          <div className="sleeve-editions-grid">
            <div className="sleeve-edition-card hover-lift">
              <Link className="product-link" to="/shop?category=Polo">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500" alt="Classic Polo" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Classic Polo
                </div>
              </Link>
            </div>
            <div className="sleeve-edition-card hover-lift">
              <Link className="product-link" to="/shop?category=Polo">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500" alt="Designer Polo" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Designer Polo
                </div>
              </Link>
            </div>
            <div className="sleeve-edition-card hover-lift">
              <Link className="product-link" to="/shop?category=Kids">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=500" alt="Kids Polo" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Kids Polo
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category Panjabi Showcase Grid (Mixed category and products) */}
      <section className="polo-showcase-section container" style={{ paddingTop: '0' }}>
        <div className="home-element">
          <div className="polo-mixed-grid">
            
            {/* Left Big Category Banner */}
            <div className="polo-category-banner hover-lift">
              <Link className="product-link" to="/shop?search=Panjabi">
                <div className="gallery-skeleton loaded image-loaded">
                  <img className="loaded" src="https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600" alt="Panjabi" loading="lazy" />
                </div>
                <div className="edition-badge-label">
                  Panjabi
                </div>
              </Link>
            </div>

            {/* Right Products list */}
            {PANJABI_PRODUCTS_DATA.map((prod) => (
              <div key={prod._id} className="polo-product-card hover-lift">
                <Link className="product-link" to={`/shop?search=Panjabi`}>
                  <div className="home-product image-loaded loaded">
                    <div className="polo-image-wrapper">
                      <img className="loaded" src={prod.images[0]} alt={prod.title} loading="lazy" />
                      
                      {/* View More overlay for the last item */}
                      {prod.isLast && (
                        <div className="hot-container-link-overlay">
                          <div className="hot-image-title">
                            <span>View</span>
                            <span>More</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="product-info">
                      <div className="product-name">{prod.title}</div>
                    </div>
                    <div className="product-price">
                      <div>
                        <strong>৳ {prod.discountPrice}.00</strong>
                        {' '}<s>৳ {prod.price}.00</s>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Bulk Order / Wholesale Promo Section */}
      <section className="wholesale-promo-section container">
        <div className="home-element">
          <Link className="wholesale-banner-link" to="/shop?search=Blank">
            <div className="wholesale-flex-row">
              <div className="wholesale-text-col">
                <h3 className="wholesale-heading">
                  Bulk Order / Wholesale <ArrowRight size={18} className="arrow-icon-green" />
                </h3>
                <p className="wholesale-description">
                  We provide plain t-shirts and apparel for all your custom branding needs from the top brands worldwide at unbeatable wholesale prices. With no minimum orders, everyone can enjoy the benefits of buying bulk t-shirts without ordering bulk quantities.
                </p>
              </div>
              <div className="wholesale-image-col">
                <img src="https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800" alt="Bulk Order and Wholesale Shirts" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Corporate Clients Logo Marquee Section */}
      <section className="clients-logo-section container">
        <div className="text-center brand-marquee-header">
          <h2 className="section-title">Trusted By Leading Brands</h2>
          <p className="section-subtitle">We manufacture custom apparel for the world's most recognized organizations</p>
        </div>
        <div className="marquee-wrapper">
          <div className="marquee-track">
            <div className="brand-logo-item"><span>MICROSOFT</span></div>
            <div className="brand-logo-item"><span>GOOGLE</span></div>
            <div className="brand-logo-item"><span>AMAZON</span></div>
            <div className="brand-logo-item"><span>META</span></div>
            <div className="brand-logo-item"><span>NETFLIX</span></div>
            <div className="brand-logo-item"><span>SAMSUNG</span></div>
            <div className="brand-logo-item"><span>INTEL</span></div>
            <div className="brand-logo-item"><span>DELL</span></div>
            <div className="brand-logo-item"><span>SONY</span></div>
            <div className="brand-logo-item"><span>NIKE</span></div>
            <div className="brand-logo-item"><span>ADIDAS</span></div>
            
            {/* Duplicate track for infinite loop */}
            <div className="brand-logo-item"><span>MICROSOFT</span></div>
            <div className="brand-logo-item"><span>GOOGLE</span></div>
            <div className="brand-logo-item"><span>AMAZON</span></div>
            <div className="brand-logo-item"><span>META</span></div>
            <div className="brand-logo-item"><span>NETFLIX</span></div>
            <div className="brand-logo-item"><span>SAMSUNG</span></div>
            <div className="brand-logo-item"><span>INTEL</span></div>
            <div className="brand-logo-item"><span>DELL</span></div>
            <div className="brand-logo-item"><span>SONY</span></div>
            <div className="brand-logo-item"><span>NIKE</span></div>
            <div className="brand-logo-item"><span>ADIDAS</span></div>
          </div>
        </div>
      </section>

      {/* Affiliate invitation section */}
      <section className="affiliate-promo-section container">
        <div className="home-element">
          <Link className="affiliate-banner-link" to="/become-an-affiliate">
            <div className="affiliate-invite-card">
              <div className="affiliate-content">
                <div className="affiliate-title">EARN MONEY</div>
                <div className="affiliate-title-sub">JOIN VELOCITYSQUAD</div>
                <div className="affiliate-hot-link">
                  <span className="check-badge-blue">✓</span>
                  {' '}An Affiliate Program by VelocityFit
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Collection Banner Panel */}
      <section className="featured-banner-panel container">
        <div className="banner-grid-split">
          <div className="split-banner-large">
            <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&auto=format&fit=crop&q=80" alt="Denim Styles" />
            <div className="split-banner-content">
              <h3>UPGRADE YOUR DENIM</h3>
              <p>Premium stretch raw indigo jeans for maximum comfort and style durability.</p>
              <Link to="/shop?category=Pants" className="btn btn-primary">Shop Denim</Link>
            </div>
          </div>
          <div className="split-banner-vertical">
            <div className="vertical-half top-half">
              <img src="https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&auto=format&fit=crop&q=80" alt="Polo Collection" />
              <div className="split-banner-content compact">
                <h3>ESSENTIAL POLOS</h3>
                <Link to="/shop?category=Polo" className="text-link">Explore Polos <ArrowRight size={14} /></Link>
              </div>
            </div>
            <div className="vertical-half bottom-half">
              <img src="https://images.unsplash.com/photo-1624222247344-550fb8ecf7db?w=500&auto=format&fit=crop&q=80" alt="Leather belts" />
              <div className="split-banner-content compact">
                <h3>ACCESSORIES</h3>
                <Link to="/shop?category=Accessories" className="text-link">Shop Belts & Wallets <ArrowRight size={14} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="featured-products container">
        <div className="section-header-row">
          <h2 className="section-title">New Arrivals</h2>
          <Link to="/shop" className="explore-all-link">Shop All Products <ArrowRight size={16} /></Link>
        </div>
        
        <div className="grid-products">
          {featuredProducts.map((product) => {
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
      </section>

      {/* Features Showcase */}
      <section className="features-showcase container">
        <div className="features-grid">
          <div className="feature-item">
            <span className="feature-icon-badge">⚡</span>
            <h4>Fast Delivery</h4>
            <p>Fast and secure shipping across Bangladesh. Cash on delivery available.</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon-badge">⭐</span>
            <h4>Premium Quality</h4>
            <p>Premium selection of premium fabric, tailoring, and original replica products.</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon-badge">🔄</span>
            <h4>Easy Exchange</h4>
            <p>7-day hassle-free exchanges if sizes do not fit your parameters.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
