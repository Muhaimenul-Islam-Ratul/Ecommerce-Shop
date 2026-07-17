import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product';

dotenv.config();

const mockProducts = [
  // Jerseys
  {
    title: 'Argentina 3-Star Home Jersey 2026',
    description: 'Official replica home jersey of the Argentina national football team with 3 stars. Breathe-tech fabric for ultimate ventilation.',
    price: 1500,
    discountPrice: 1200,
    images: ['https://images.unsplash.com/photo-1620987278429-ab178d6eb547?w=600&auto=format&fit=crop&q=60'],
    category: 'Jersey',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Sky Blue/White', 'Navy Blue'],
    stock: 50,
    isFeatured: true,
  },
  {
    title: 'Brazil Home Jersey 2026',
    description: 'Classic yellow and green home jersey representing the Seleção. Premium sweat-wicking lightweight polyester.',
    price: 1500,
    discountPrice: 1200,
    images: ['https://images.unsplash.com/photo-1518063319789-7217e6706b04?w=600&auto=format&fit=crop&q=60'],
    category: 'Jersey',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Yellow', 'Blue'],
    stock: 45,
    isFeatured: true,
  },
  {
    title: 'Germany Training Jersey 2026',
    description: 'German national team training jersey in sleek black and red accenting. Slim-fit cut with moisture management.',
    price: 1600,
    discountPrice: 1350,
    images: ['https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=60'],
    category: 'Jersey',
    sizes: ['M', 'L', 'XL'],
    colors: ['Black', 'White'],
    stock: 30,
    isFeatured: false,
  },

  // Polos
  {
    title: 'Classic Pine Green Polo Shirt',
    description: 'Premium cotton pique knit polo shirt featuring a classic structured collar, 2-button placket, and ribbed cuffs.',
    price: 1200,
    discountPrice: 990,
    images: ['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&auto=format&fit=crop&q=60'],
    category: 'Polo',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Pine Green', 'Navy Blue', 'Burgundy'],
    stock: 80,
    isFeatured: true,
  },
  {
    title: 'Retro Striped Polo T-Shirt',
    description: 'Engineered multi-colored horizontal stripes on soft combed cotton fabric. Relaxed fit style for semi-formal layouts.',
    price: 1300,
    discountPrice: 1100,
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop&q=60'],
    category: 'Polo',
    sizes: ['M', 'L', 'XL'],
    colors: ['Navy/White Striped', 'Red/Navy Striped'],
    stock: 60,
    isFeatured: true,
  },
  {
    title: 'Maroon Textured Knit Polo',
    description: 'Sophisticated textured knit structure, contrasting tipping on collar and sleeves. High durability and shape retention.',
    price: 1400,
    discountPrice: 1250,
    images: ['https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=600&auto=format&fit=crop&q=60'],
    category: 'Polo',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Maroon', 'Charcoal Grey'],
    stock: 40,
    isFeatured: false,
  },

  // Pants
  {
    title: 'Slim Fit Cotton Chinos - Olive Green',
    description: 'Tailored slim-fit chinos crafted from stretchable cotton twill. Extremely comfortable, featuring a clean front styling.',
    price: 1800,
    discountPrice: 1490,
    images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=60'],
    category: 'Pants',
    sizes: ['30', '32', '34', '36'],
    colors: ['Olive Green', 'Khaki', 'Black'],
    stock: 35,
    isFeatured: true,
  },
  {
    title: 'Classic Khaki Smart Trousers',
    description: 'Versatile smart chinos suitable for both office wear and casual weekends. Finished with detailed interior stitching.',
    price: 1800,
    discountPrice: 1490,
    images: ['https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&auto=format&fit=crop&q=60'],
    category: 'Pants',
    sizes: ['30', '32', '34', '36'],
    colors: ['Khaki', 'Navy'],
    stock: 40,
    isFeatured: false,
  },
  {
    title: 'Premium Raw Indigo Denim Jeans',
    description: 'Heavyweight indigo denim with a subtle wash and whiskers. Classic five-pocket setup with signature metal rivets.',
    price: 2200,
    discountPrice: 1890,
    images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop&q=60'],
    category: 'Pants',
    sizes: ['30', '32', '34', '36'],
    colors: ['Indigo Blue', 'Charcoal Black'],
    stock: 25,
    isFeatured: true,
  },

  // Accessories
  {
    title: 'Handcrafted Premium Leather Belt',
    description: 'Genuine full-grain leather belt with a solid antique-brass finished buckle. Adjustable sizing with clean edge details.',
    price: 950,
    discountPrice: 850,
    images: ['https://images.unsplash.com/photo-1624222247344-550fb8ecf7db?w=600&auto=format&fit=crop&q=60'],
    category: 'Accessories',
    sizes: ['One Size'],
    colors: ['Tan Brown', 'Dark Black'],
    stock: 100,
    isFeatured: true,
  },
  {
    title: 'Minimalist Leather Wallet',
    description: 'Ultra-slim leather bi-fold wallet. Quick-access card slots, cash compartment, and RFID blocking layer.',
    price: 1200,
    discountPrice: 990,
    images: ['https://images.unsplash.com/photo-1627124765111-f4398f59666f?w=600&auto=format&fit=crop&q=60'],
    category: 'Accessories',
    sizes: ['One Size'],
    colors: ['Dark Brown', 'Black'],
    stock: 75,
    isFeatured: false,
  },

  // Kids
  {
    title: 'Kids Pastel Pink Summer Dress',
    description: 'Breathable lightweight organic cotton dress with ruffle details. Comfortable elastic waist for active toddlers.',
    price: 990,
    discountPrice: 790,
    images: ['https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=600&auto=format&fit=crop&q=60'],
    category: 'Kids',
    sizes: ['2-3 Years', '3-4 Years', '4-5 Years'],
    colors: ['Pastel Pink', 'Light Blue'],
    stock: 30,
    isFeatured: true,
  },
  {
    title: 'Kids Bright Polo & Short Set',
    description: 'Pique knit polo matched with canvas shorts. Activewear comfort for playgrounds and summer family gatherings.',
    price: 1100,
    discountPrice: 890,
    images: ['https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&auto=format&fit=crop&q=60'],
    category: 'Kids',
    sizes: ['3-4 Years', '4-5 Years', '5-6 Years'],
    colors: ['Sky Blue/Grey Short'],
    stock: 35,
    isFeatured: false,
  }
];

const seedDatabase = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/clothing-brand';
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products.');

    // Insert mock products
    const seeded = await Product.insertMany(mockProducts);
    console.log(`Successfully seeded ${seeded.length} mock products!`);

    await mongoose.disconnect();
    console.log('MongoDB disconnected.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
