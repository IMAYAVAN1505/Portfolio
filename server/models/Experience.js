import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    location: { type: String, default: 'Remote' },
    employmentType: { type: String, default: 'Full-Time' },
    startDate: { type: String, required: true },
    endDate: { type: String, default: 'Present' },
    current: { type: Boolean, default: false },
    description: { type: String, required: true },
    responsibilities: [{ type: String }],
    technologies: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: 'experiences',
  }
);

const Experience = mongoose.model('Experience', experienceSchema);
export default Experience;
