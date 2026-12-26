import rateLimit from 'express-rate-limit';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SPAM_PATTERNS = [
  /https?:\/\/\S+.*https?:\/\/\S+/i,
  /\b(viagra|cialis|casino|lottery|crypto giveaway|click here to win)\b/i,
];

export const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many contact requests from this IP. Please try again in 15 minutes.',
  },
});

export const validateContactSubmission = (req, res, next) => {
  const { name, email, subject, message, website, formStartedAt } = req.body || {};

  // Honeypot field check: bots often fill hidden fields like "website"
  if (typeof website === 'string' && website.trim().length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Spam detection triggered. Submission rejected.',
    });
  }

  // Timing check: reject instant automated submissions (< 2 seconds)
  if (formStartedAt) {
    const elapsedMs = Date.now() - Number(formStartedAt);
    if (!Number.isNaN(elapsedMs) && elapsedMs < 2000) {
      return res.status(400).json({
        success: false,
        message: 'Form submitted too quickly. Please try again.',
      });
    }
  }

  const errors = {};
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';

  if (cleanName.length < 2 || cleanName.length > 100) {
    errors.name = 'Name must be between 2 and 100 characters.';
  }

  if (!EMAIL_REGEX.test(cleanEmail) || cleanEmail.length > 160) {
    errors.email = 'Please provide a valid email address.';
  }

  if (cleanSubject.length < 3 || cleanSubject.length > 180) {
    errors.subject = 'Subject must be between 3 and 180 characters.';
  }

  if (cleanMessage.length < 10 || cleanMessage.length > 3000) {
    errors.message = 'Message must be between 10 and 3000 characters.';
  }

  const combinedText = `${cleanSubject} ${cleanMessage}`;
  if (SPAM_PATTERNS.some((pattern) => pattern.test(combinedText))) {
    return res.status(400).json({
      success: false,
      message: 'Your message was flagged by our spam filter. Please remove suspicious links or phrases.',
    });
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Please fix the highlighted validation errors.',
      errors,
    });
  }

  req.validatedContact = {
    name: cleanName,
    email: cleanEmail.toLowerCase(),
    subject: cleanSubject,
    message: cleanMessage,
  };

  return next();
};
