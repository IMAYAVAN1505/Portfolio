import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    brandName: { type: String, default: 'MyProfile', trim: true },
    headline: { type: String, required: true, trim: true },
    roles: [{ type: String, trim: true }],
    heroSubtitle: { type: String, required: true },
    bio: { type: String, required: true },
    aboutExtended: { type: String, default: '' },
    aboutHighlights: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
    profileImage: {
      url: { type: String, required: true },
      publicId: { type: String, default: '' },
    },
    resumeUrl: { type: String, required: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, default: '' },
    location: { type: String, required: true },
    availability: { type: String, default: 'Available for Full-Time & Freelance' },
    socialLinks: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      twitter: { type: String, default: '' },
      website: { type: String, default: '' },
    },
    techStrip: [
      {
        name: { type: String, required: true },
        category: { type: String, default: 'Stack' },
      },
    ],
    stats: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
        suffix: { type: String, default: '' },
        icon: { type: String, default: 'Code2' },
      },
    ],
    services: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        icon: { type: String, default: 'Layers' },
        tags: [{ type: String }],
      },
    ],
    processSteps: [
      {
        stepNumber: { type: String, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true },
        icon: { type: String, default: 'Compass' },
      },
    ],
    faqs: [
      {
        question: { type: String, required: true },
        answer: { type: String, required: true },
      },
    ],
    cta: {
      badge: { type: String, default: 'Let’s Collaborate' },
      title: { type: String, default: 'Have a project in mind? Let’s build it together.' },
      subtitle: {
        type: String,
        default: 'From architecture to deployment, I craft scalable, high-impact MERN web applications.',
      },
    },
  },
  {
    timestamps: true,
    collection: 'profiles',
  }
);

const Profile = mongoose.model('Profile', profileSchema);
export default Profile;
