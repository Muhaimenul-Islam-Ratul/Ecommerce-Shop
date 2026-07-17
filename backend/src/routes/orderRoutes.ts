import { Router, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth';
import Order from '../models/Order';
import Product from '../models/Product';
import User from '../models/User';

const router = Router();

// @route   POST /api/orders
// @desc    Create a new order
// @access  Private
router.post('/', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'User payload missing' });
    }

    const { items, shippingAddress } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items in order' });
    }

    if (!shippingAddress || !shippingAddress.street || !shippingAddress.city || !shippingAddress.postalCode || !shippingAddress.country || !shippingAddress.phone) {
      return res.status(400).json({ message: 'Complete shipping address is required' });
    }

    // Find the user in MongoDB
    const mongoUser = await User.findOne({ firebaseUid: req.user.firebaseUid });
    if (!mongoUser) {
      return res.status(404).json({ message: 'User profile not found in MongoDB' });
    }

    // Process and validate items, calculate total amount, adjust stock
    let totalAmount = 0;
    const orderItemsToSave = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.productId}` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for product: ${product.title}` });
      }

      // Calculate price (using discount price if available)
      const currentPrice = product.discountPrice !== undefined ? product.discountPrice : product.price;
      
      // Decrease stock
      product.stock -= item.quantity;
      await product.save();

      totalAmount += currentPrice * item.quantity;

      orderItemsToSave.push({
        productId: product._id as any,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor,
        price: currentPrice,
      });
    }

    // Create the order
    const order = new Order({
      userId: mongoUser._id as any,
      items: orderItemsToSave,
      totalAmount,
      shippingAddress,
      paymentStatus: 'pending', // Default payment status is pending
      orderStatus: 'processing',
    });

    const savedOrder = await order.save();

    // Optionally update user's default shipping address if not already present
    if (!mongoUser.shippingAddress || !mongoUser.shippingAddress.street) {
      mongoUser.shippingAddress = shippingAddress;
      await mongoUser.save();
    }

    res.status(201).json(savedOrder);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Server error creating order' });
  }
});

// @route   GET /api/orders/my-orders
// @desc    Get order history for logged-in user
// @access  Private
router.get('/my-orders', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'User payload missing' });
    }

    const mongoUser = await User.findOne({ firebaseUid: req.user.firebaseUid });
    if (!mongoUser) {
      return res.status(404).json({ message: 'User profile not found' });
    }

    const orders = await Order.find({ userId: mongoUser._id })
      .populate('items.productId', 'title price images discountPrice')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error('Error fetching user orders:', error);
    res.status(500).json({ message: 'Server error fetching orders' });
  }
});

// @route   GET /api/orders/:id
// @desc    Get order details by ID
// @access  Private
router.get('/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'User payload missing' });
    }

    const mongoUser = await User.findOne({ firebaseUid: req.user.firebaseUid });
    if (!mongoUser) {
      return res.status(404).json({ message: 'User profile not found' });
    }

    const order = await Order.findById(req.params.id)
      .populate('items.productId', 'title price images discountPrice');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Verify ownership or admin role
    const isOwner = order.userId.toString() === mongoUser._id.toString();
    const isAdmin = mongoUser.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Forbidden: You do not own this order' });
    }

    res.json(order);
  } catch (error) {
    console.error('Error fetching order detail:', error);
    res.status(500).json({ message: 'Server error fetching order details' });
  }
});

export default router;
