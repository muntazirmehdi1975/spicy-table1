import express from 'express';
import { FoodItem } from '../models/FoodItem.js';
import { Order } from '../models/Order.js';
import { Cart } from '../models/Cart.js';
import { protect } from '../middleware/auth.js';
import { createOrderNumber } from '../utils/orderNumber.js';
import { sendOrderConfirmation } from '../utils/email.js';

const router = express.Router();

router.post('/', protect, async (req, res, next) => {
  try {
    const { items, customer, deliveryAddress, paymentMethod } = req.body;
    if (!items?.length) return res.status(400).json({ message: 'Order must include at least one item' });

    const ids = items.map((item) => item.foodId);
    const foods = await FoodItem.find({ _id: { $in: ids }, isAvailable: true });
    const foodMap = new Map(foods.map((food) => [food._id.toString(), food]));

    const orderItems = items.map((item) => {
      const food = foodMap.get(item.foodId);
      if (!food) throw new Error('One or more food items are unavailable');
      return {
        food: food._id,
        name: food.name,
        price: food.price,
        quantity: Math.max(1, Number(item.quantity)),
        image: food.image
      };
    });

    const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = subtotal >= 2500 ? 0 : 120;

    const order = await Order.create({
      orderNumber: createOrderNumber(),
      user: req.user._id,
      customer,
      deliveryAddress,
      paymentMethod,
      paymentStatus: paymentMethod === 'online' ? 'paid' : 'pending',
      items: orderItems,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee
    });

    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
    await sendOrderConfirmation(order);

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
});

router.get('/mine', protect, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
});

router.get('/track/:orderNumber', async (req, res, next) => {
  try {
    const order = await Order.findOne({ orderNumber: req.params.orderNumber });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (error) {
    next(error);
  }
});

export default router;
