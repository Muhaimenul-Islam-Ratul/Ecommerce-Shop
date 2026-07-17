import { Router, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth';
import User from '../models/User';

const router = Router();

// @route   POST /api/users/sync
// @desc    Sync Firebase authenticated user with MongoDB
// @access  Private
router.post('/sync', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'User payload missing' });
    }

    const { firebaseUid, email, name } = req.user;

    let user = await User.findOne({ firebaseUid });

    if (!user) {
      user = new User({
        firebaseUid,
        email,
        name,
        role: 'customer',
      });
      await user.save();
      return res.status(201).json({ message: 'User created and synced', user });
    }

    // Optional: update details if changed
    let hasChanged = false;
    if (user.email !== email) {
      user.email = email;
      hasChanged = true;
    }
    if (user.name !== name && name) {
      user.name = name;
      hasChanged = true;
    }

    if (hasChanged) {
      await user.save();
    }

    res.json({ message: 'User synced successfully', user });
  } catch (error) {
    console.error('Error syncing user:', error);
    res.status(500).json({ message: 'Server error syncing user' });
  }
});

// @route   GET /api/users/profile
// @desc    Get current user profile from MongoDB
// @access  Private
router.get('/profile', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'User payload missing' });
    }

    const user = await User.findOne({ firebaseUid: req.user.firebaseUid });
    if (!user) {
      return res.status(404).json({ message: 'User profile not found in MongoDB' });
    }

    res.json(user);
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ message: 'Server error fetching user profile' });
  }
});

// @route   PUT /api/users/profile
// @desc    Update current user profile (like name and shipping address)
// @access  Private
router.put('/profile', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'User payload missing' });
    }

    const { name, shippingAddress } = req.body;
    const user = await User.findOne({ firebaseUid: req.user.firebaseUid });

    if (!user) {
      return res.status(404).json({ message: 'User profile not found' });
    }

    if (name) user.name = name;
    if (shippingAddress) {
      user.shippingAddress = {
        ...user.shippingAddress,
        ...shippingAddress,
      };
    }

    await user.save();
    res.json({ message: 'Profile updated successfully', user });
  } catch (error) {
    console.error('Error updating user profile:', error);
    res.status(500).json({ message: 'Server error updating profile' });
  }
});

export default router;
