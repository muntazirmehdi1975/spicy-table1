import express from 'express';
import { Cart } from '../models/Cart.js';
import { FoodItem } from '../models/FoodItem.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);

async function getCart(userId) {
  return Cart.findOneAndUpdate({ user: userId }, { $setOnInsert: { items: [] } }, { upsert: true, new: true }).populate('items.food');
}

router.get('/', async (req, res, next) => {
  try {
    res.json(await getCart(req.user._id));
  } catch (error) {
    next(error);
  }
});

router.post('/items', async (req, res, next) => {
  try {
    const { foodId, quantity = 1 } = req.body;
    const food = await FoodItem.findById(foodId);
    if (!food || !food.isAvailable) return res.status(404).json({ message: 'Food item not available' });

    const cart = await Cart.findOneAndUpdate({ user: req.user._id }, { $setOnInsert: { items: [] } }, { upsert: true, new: true });
    const item = cart.items.find((entry) => entry.food.toString() === foodId);
    if (item) item.quantity += Number(quantity);
    else cart.items.push({ food: foodId, quantity });

    await cart.save();
    res.status(201).json(await cart.populate('items.food'));
  } catch (error) {
    next(error);
  }
});

router.put('/items/:foodId', async (req, res, next) => {
  try {
    const cart = await getCart(req.user._id);
    const item = cart.items.find((entry) => entry.food._id.toString() === req.params.foodId);
    if (!item) return res.status(404).json({ message: 'Cart item not found' });
    item.quantity = Math.max(1, Number(req.body.quantity || 1));
    await cart.save();
    res.json(await cart.populate('items.food'));
  } catch (error) {
    next(error);
  }
});

router.delete('/items/:foodId', async (req, res, next) => {
  try {
    const cart = await getCart(req.user._id);
    cart.items = cart.items.filter((entry) => entry.food._id.toString() !== req.params.foodId);
    await cart.save();
    res.json(await cart.populate('items.food'));
  } catch (error) {
    next(error);
  }
});

router.delete('/', async (req, res, next) => {
  try {
    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] }, { upsert: true });
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    next(error);
  }
});

export default router;
