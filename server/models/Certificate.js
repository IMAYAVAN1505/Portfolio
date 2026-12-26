import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    issuer: { type: String, required: true, trim: true },
    issueDate: { type: String, required: true },
    credentialId: { type: String, default: '' },
    credentialUrl: { type: String, default: '' },
    image: {
      url: { type: String, required: true },
      publicId: { type: String, default: '' },
    },
    skills: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: 'certificates',
  }
);

const Certificate = mongoose.model('Certificate', certificateSchema);
export default Certificate;
