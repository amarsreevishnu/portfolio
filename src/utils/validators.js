const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validate contact form fields and return an errors map.
 * @param {{ name: string, email: string, subject: string, message: string }} values
 * @returns {Record<string, string>}
 */
export function validateContactForm(values) {
  const errors = {};
  const name = values.name?.trim() ?? '';
  const email = values.email?.trim() ?? '';
  const subject = values.subject?.trim() ?? '';
  const message = values.message?.trim() ?? '';

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Please add a subject for your message.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!message) {
    errors.message = 'Please write a brief message.';
  } else if (message.length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}
