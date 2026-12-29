import mongoose from 'mongoose';

export const CATEGORIES = [
  'Food',
  'Travel',
  'Shopping',
  'Bills',
  'Health',
  'Entertainment',
  'Salary',
  'Other',
];

const transactionSchema = new mongoose.Schema(
  {
    // Every transaction belongs to one user - this is how data is kept private
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 100 },
    amount: { type: Number, required: true, min: 0.01 },
    type: { type: String, enum: ['income', 'expense'], required: true },
    category: { type: String, enum: CATEGORIES, required: true },
    date: { type: Date, required: true, default: Date.now },
    note: { type: String, trim: true, maxlength: 300, default: '' },
  },
  { timestamps: true }
);

// Compound index: most queries filter by user and sort by date
transactionSchema.index({ user: 1, date: -1 });

export default mongoose.model('Transaction', transactionSchema);
