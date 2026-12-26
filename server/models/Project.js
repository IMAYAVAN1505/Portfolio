import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, unique: true },
    category: { type: String, required: true, trim: true },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    image: {
      url: { type: String, required: true },
      publicId: { type: String, default: '' },
    },
    technologies: [{ type: String }],
    githubUrl: { type: String, required: true },
    liveUrl: { type: String, default: '' },
    featured: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: 'projects',
  }
);

const Project = mongoose.model('Project', projectSchema);
export default Project;
