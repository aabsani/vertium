// Pure-ESM validation and sanitization rules shared between Contact.jsx and functions/api/consultation.js

export const FIELD_LIMITS = {
  fullName: { min: 2, max: 100 },
  email: { max: 254 },
  phone: { minDigits: 7, maxDigits: 15, max: 30 },
  organization: { max: 120 },
  message: { min: 15, max: 2000 },
};

// Minimum human fill duration (ms) to deter instant automated submissions
export const MIN_FORM_FILL_MS = 1800;

export const SERVICE_LABELS = {
  'international-health': 'International Health',
  aviation: 'Aviation Services',
  'travel-coordination': 'Travel Coordination',
  'tech-solutions': 'Tech Solutions',
  general: 'General Inquiry',
};

export const ALLOWED_SERVICES = Object.keys(SERVICE_LABELS);

export const URGENCY_LABELS = {
  standard: 'Standard — Response within 24 hours',
  priority: 'Priority — Upcoming within 48–72 hours',
  urgent: 'Urgent — Immediate operations desk attention',
};

export const ALLOWED_URGENCIES = Object.keys(URGENCY_LABELS);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_PATTERN = /^[+\d\s().-]+$/;
const SINGLE_LINE_CONTROL_CHARS = /[\u0000-\u001F\u007F]+/g;
const MULTILINE_CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]+/g;

// Strips ASCII control characters (including CR/LF to prevent email header injection) and collapses spaces
export function sanitizeSingleLine(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(SINGLE_LINE_CONTROL_CHARS, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Normalizes line endings and removes non-printable control characters while preserving paragraphs
export function sanitizeMultiline(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\r\n?/g, '\n')
    .replace(MULTILINE_CONTROL_CHARS, '')
    .trim();
}

// Normalizes an untrusted consultation payload before validation
export function sanitizeConsultationPayload(raw = {}) {
  const safe = raw && typeof raw === 'object' ? raw : {};

  return {
    fullName: sanitizeSingleLine(safe.fullName),
    email: sanitizeSingleLine(safe.email),
    phone: sanitizeSingleLine(safe.phone),
    organization: sanitizeSingleLine(safe.organization),
    service: sanitizeSingleLine(safe.service),
    urgency: sanitizeSingleLine(safe.urgency),
    message: sanitizeMultiline(safe.message),
  };
}

// Escapes HTML special characters before interpolating user input into email markup
export function escapeHtml(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Enforces required fields, length bounds, format checks, and strict allowlists on both client and server
export function validateConsultationPayload(raw) {
  const sanitized = sanitizeConsultationPayload(raw);
  const errors = {};

  if (sanitized.fullName.length < FIELD_LIMITS.fullName.min) {
    errors.fullName = 'Please enter your full name.';
  } else if (sanitized.fullName.length > FIELD_LIMITS.fullName.max) {
    errors.fullName = `Full name must be ${FIELD_LIMITS.fullName.max} characters or fewer.`;
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.';
  } else if (sanitized.email.length > FIELD_LIMITS.email.max) {
    errors.email = `Email address must be ${FIELD_LIMITS.email.max} characters or fewer.`;
  } else if (!EMAIL_PATTERN.test(sanitized.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (sanitized.phone) {
    const digits = sanitized.phone.replace(/\D/g, '');
    if (
      sanitized.phone.length > FIELD_LIMITS.phone.max ||
      !PHONE_CHARS_PATTERN.test(sanitized.phone) ||
      digits.length < FIELD_LIMITS.phone.minDigits ||
      digits.length > FIELD_LIMITS.phone.maxDigits
    ) {
      errors.phone = `Please enter a valid phone number (${FIELD_LIMITS.phone.minDigits}–${FIELD_LIMITS.phone.maxDigits} digits).`;
    }
  }

  if (sanitized.organization.length > FIELD_LIMITS.organization.max) {
    errors.organization = `Organization name must be ${FIELD_LIMITS.organization.max} characters or fewer.`;
  }

  if (!ALLOWED_SERVICES.includes(sanitized.service)) {
    errors.service = 'Please select a valid Vertium division.';
  }

  if (!ALLOWED_URGENCIES.includes(sanitized.urgency)) {
    errors.urgency = 'Please select a valid priority level.';
  }

  if (sanitized.message.length < FIELD_LIMITS.message.min) {
    errors.message = `Please include a brief summary of your request (at least ${FIELD_LIMITS.message.min} characters).`;
  } else if (sanitized.message.length > FIELD_LIMITS.message.max) {
    errors.message = `Message must be ${FIELD_LIMITS.message.max} characters or fewer.`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}
