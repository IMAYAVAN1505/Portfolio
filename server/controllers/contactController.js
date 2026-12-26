import ContactMessage from '../models/ContactMessage.js';

export const submitContactMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.validatedContact;

    const savedMessage = await ContactMessage.create({
      name,
      email,
      subject,
      message,
      ipAddress: req.ip || req.headers['x-forwarded-for'] || '',
      userAgent: req.get('User-Agent') || '',
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Your message has been received and saved.',
      data: {
        id: savedMessage._id,
        name: savedMessage.name,
        subject: savedMessage.subject,
        createdAt: savedMessage.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getContactMessages = async (req, res, next) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    next(error);
  }
};

export const updateContactStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const updated = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!updated) {
      res.status(404);
      throw new Error('Contact message not found.');
    }
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
};

export const deleteContactMessage = async (req, res, next) => {
  try {
    const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404);
      throw new Error('Contact message not found.');
    }
    res.status(200).json({ success: true, message: 'Message deleted.' });
  } catch (error) {
    next(error);
  }
};
