import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    organization: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    category: { type: String, default: 'Award' },
    metric: { type: String, default: '' },
    description: { type: String, required: true },
    icon: { type: String, default: 'Trophy' },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: 'achievements',
  }
);

const Achievement = mongoose.model('Achievement', achievementSchema);
export default Achievement;
