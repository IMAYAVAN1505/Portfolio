import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true, trim: true },
    institution: { type: String, required: true, trim: true },
    location: { type: String, default: '' },
    startYear: { type: String, required: true },
    endYear: { type: String, required: true },
    gpa: { type: String, default: '' },
    description: { type: String, default: '' },
    highlights: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: 'educations',
  }
);

const Education = mongoose.model('Education', educationSchema);
export default Education;
