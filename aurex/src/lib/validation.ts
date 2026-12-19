export interface QuoteForm {
  fullName: string;
  email: string;
  phone: string;
  vehicle: string;
  service: string;
  message: string;
  /** Honeypot: real users never fill this */
  website: string;
}

export type FormErrors = Partial<Record<keyof QuoteForm, string>>;

export const emptyForm: QuoteForm = {
  fullName: '',
  email: '',
  phone: '',
  vehicle: '',
  service: '',
  message: '',
  website: '',
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(f: QuoteForm): FormErrors {
  const e: FormErrors = {};
  const name = f.fullName.trim();
  if (name.length < 2) e.fullName = 'Please enter your full name.';
  else if (name.length > 100) e.fullName = 'Name is too long.';

  if (!EMAIL.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  else if (f.email.length > 254) e.email = 'Email is too long.';

  const digits = f.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) e.phone = 'Please enter a valid phone number (10+ digits).';
  else if (!/^[\d\s()+\-.]+$/.test(f.phone)) e.phone = 'Phone can only contain digits and + ( ) - .';

  const v = f.vehicle.trim();
  if (v.length < 2) e.vehicle = 'Please enter your vehicle make and model.';
  else if (v.length > 100) e.vehicle = 'Vehicle text is too long.';

  if (!f.service) e.service = 'Please choose a service.';

  if (f.message.length > 1500) e.message = 'Message must be 1,500 characters or fewer.';
  return e;
}
