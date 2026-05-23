import express from 'express';
import { FoodItem } from '../models/FoodItem.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

const starterFoods = [
  ['Classic Beef Burger', 'Juicy beef patty with cheese, lettuce, and house sauce.', 'Burgers', 690, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80', true],
  ['Crispy Zinger Burger', 'Crunchy chicken fillet with spicy mayo and fresh slaw.', 'Burgers', 620, 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80', false],
  ['Chicken Fajita Pizza', 'Loaded pizza with fajita chicken, capsicum, onion, and mozzarella.', 'Pizza', 1390, 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=900&q=80', true],
  ['Loaded Masala Fries', 'Crispy fries topped with masala, cheese sauce, and jalapenos.', 'Fries', 430, 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80', false],
  ['Chicken Tikka BBQ', 'Smoky tikka pieces served with chutney and salad.', 'BBQ', 880, 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80', true],
  ['Mutton Karahi', 'Traditional wok-cooked mutton karahi with tomatoes and green chilies.', 'Karahi', 2290, 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80', true],
  ['Chicken Biryani', 'Aromatic basmati rice layered with spiced chicken and herbs.', 'Biryani', 520, 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=80', true],
  ['Mint Margarita', 'Refreshing lemon and mint cooler.', 'Drinks', 260, 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=900&q=80', false],
  ['Gulab Jamun', 'Warm milk-solid dessert soaked in light cardamom syrup.', 'Desserts', 280, 'https://images.unsplash.com/photo-1605197161470-d0261cac6767?auto=format&fit=crop&w=900&q=80', false]
];

router.get('/', async (req, res, next) => {
  try {
    const { category, search, featured } = req.query;
    const filter = { isAvailable: true };

    if (category && category !== 'All') filter.category = category;
    if (featured === 'true') filter.isFeatured = true;
    if (search) filter.$text = { $search: search };

    const foods = await FoodItem.find(filter).sort({ isFeatured: -1, createdAt: -1 });
    res.json(foods);
  } catch (error) {
    next(error);
  }
});

router.post('/', protect, adminOnly, async (req, res, next) => {
  try {
    const food = await FoodItem.create(req.body);
    res.status(201).json(food);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const food = await FoodItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!food) return res.status(404).json({ message: 'Food item not found' });
    res.json(food);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const food = await FoodItem.findByIdAndDelete(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food item not found' });
    res.json({ message: 'Food item deleted' });
  } catch (error) {
    next(error);
  }
});

router.post('/seed', async (_req, res, next) => {
  try {
    const count = await FoodItem.countDocuments();
    if (count > 0) return res.json({ message: 'Food items already exist', count });

    const docs = starterFoods.map(([name, description, category, price, image, isFeatured]) => ({
      name,
      description,
      category,
      price,
      image,
      isFeatured
    }));
    const foods = await FoodItem.insertMany(docs);
    res.status(201).json({ message: 'Seeded food items', count: foods.length });
  } catch (error) {
    next(error);
  }
});

export default router;
