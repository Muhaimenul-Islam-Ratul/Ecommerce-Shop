import { Router, Request, Response } from 'express';
import Product from '../models/Product';

const router = Router();

// @route   GET /api/products
// @desc    Get all products with filters
router.get('/', async (req: Request, res: Response) => {
  try {
    const { category, search, isFeatured, limit, sort } = req.query;
    const query: any = {};

    if (category) {
      query.category = String(category);
    }

    if (search) {
      query.$or = [
        { title: { $regex: String(search), $options: 'i' } },
        { description: { $regex: String(search), $options: 'i' } },
      ];
    }

    if (isFeatured) {
      query.isFeatured = isFeatured === 'true';
    }

    let productQuery = Product.find(query);

    // Sorting
    if (sort === 'price-low-high') {
      productQuery = productQuery.sort({ price: 1 });
    } else if (sort === 'price-high-low') {
      productQuery = productQuery.sort({ price: -1 });
    } else {
      productQuery = productQuery.sort({ createdAt: -1 }); // Default new arrivals
    }

    // Limit
    if (limit) {
      productQuery = productQuery.limit(Number(limit));
    }

    const products = await productQuery;
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Server error fetching products' });
  }
});

// @route   GET /api/products/:id
// @desc    Get product details by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    console.error('Error fetching product detail:', error);
    res.status(500).json({ message: 'Server error fetching product details' });
  }
});

// @route   POST /api/products
// @desc    Create a product (For dev/admin)
router.post('/', async (req: Request, res: Response) => {
  try {
    const { title, description, price, discountPrice, images, category, sizes, colors, stock, isFeatured } = req.body;
    
    if (!title || !description || !price || !images || !category || stock === undefined) {
      return res.status(400).json({ message: 'Please fill in all required fields' });
    }

    const newProduct = new Product({
      title,
      description,
      price,
      discountPrice,
      images,
      category,
      sizes,
      colors,
      stock,
      isFeatured: !!isFeatured,
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ message: 'Server error creating product' });
  }
});

// @route   PUT /api/products/:id
// @desc    Update a product (For dev/admin)
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(updatedProduct);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ message: 'Server error updating product' });
  }
});

// @route   DELETE /api/products/:id
// @desc    Delete a product (For dev/admin)
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Server error deleting product' });
  }
});

export default router;
