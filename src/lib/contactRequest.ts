// "Contact us for Demo": validation and email composition. The gallery is a static site with no backend, so sending
// means composing a mailto: link that opens the visitor's own mail app, addressed to CONTACT_EMAIL, with the form
// fields in the subject and body. (To send without a mail client, post the same ContactRequest to your own endpoint.)

export const CONTACT_EMAIL = 'ahsanalnasar@gmail.com';

export interface ContactRequest {
  name: string;
  email: string;
  company: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactRequest, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns an error message per invalid field (empty object = valid). */
export function validateContact(r: ContactRequest): ContactErrors {
  const errors: ContactErrors = {};
  if (r.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL.test(r.email.trim())) errors.email = 'Please enter a valid email address.';
  if (r.message.trim().length < 10) errors.message = 'Please tell us a little about what you would like to see (10+ characters).';
  return errors;
}

/** Strips control characters (and so CR/LF header injection) from a single-line value. */
const oneLine = (s: string): string => s.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();

/** The subject and plain-text body of the request email. */
export function composeEmail(r: ContactRequest): { subject: string; body: string } {
  const name = oneLine(r.name);
  const subject = `Aaira demo request from ${name}`;
  const body = [
    'Hello,',
    '',
    'I would like to request a demo of the Aaira Controls Framework.',
    '',
    `Name: ${name}`,
    `Email: ${oneLine(r.email)}`,
    `Company: ${oneLine(r.company) || '-'}`,
    '',
    'What I would like to see:',
    r.message.trim(),
  ].join('\r\n');
  return { subject, body };
}

/** mailto: URL for the request (subject and body percent-encoded). */
export function buildMailto(r: ContactRequest, to: string = CONTACT_EMAIL): string {
  const { subject, body } = composeEmail(r);
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
