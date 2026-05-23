import express from 'express';
import { ContactMessage } from '../models/ContactMessage.js';

const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const message = await ContactMessage.create(req.body);
    res.status(201).json({ message: 'Message received', id: message._id });
  } catch (error) {
    next(error);
  }
});

export default router;
