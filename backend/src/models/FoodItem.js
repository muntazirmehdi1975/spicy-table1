import mongoose from 'mongoose';

const foodItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Burgers', 'Pizza', 'Fries', 'BBQ', 'Karahi', 'Biryani', 'Drinks', 'Desserts']
    },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true },
    isAvailable: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

foodItemSchema.index({ name: 'text', description: 'text', category: 'text' });

export const FoodItem = mongoose.model('FoodItem', foodItemSchema);
