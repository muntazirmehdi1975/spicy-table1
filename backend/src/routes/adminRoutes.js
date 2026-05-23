import express from 'express';
import { protect, adminOnly } from '../middleware/auth.js';
import { Order } from '../models/Order.js';
import { User } from '../models/User.js';
import { FoodItem } from '../models/FoodItem.js';
import { ContactMessage } from '../models/ContactMessage.js';

const router = express.Router();
router.use(protect, adminOnly);

router.get('/stats', async (_req, res, next) => {
  try {
    const [orders, customers, foods, unreadMessages] = await Promise.all([
      Order.find(),
      User.countDocuments({ role: 'customer' }),
      FoodItem.countDocuments(),
      ContactMessage.countDocuments({ isRead: false })
    ]);

    const delivered = orders.filter((order) => order.status === 'delivered');
    const revenue = delivered.reduce((sum, order) => sum + order.total, 0);

    res.json({
      totalOrders: orders.length,
      deliveredOrders: delivered.length,
      revenue,
      customers,
      foods,
      unreadMessages
    });
  } catch (error) {
    next(error);
  }
});

router.get('/orders', async (_req, res, next) => {
  try {
    res.json(await Order.find().populate('user', 'name email phone').sort({ createdAt: -1 }));
  } catch (error) {
    next(error);
  }
});

router.patch('/orders/:id/status', async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (error) {
    next(error);
  }
});

router.get('/customers', async (_req, res, next) => {
  try {
    res.json(await User.find({ role: 'customer' }).select('-password').sort({ createdAt: -1 }));
  } catch (error) {
    next(error);
  }
});

export default router;
