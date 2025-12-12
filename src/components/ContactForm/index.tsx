import { useEffect, useState } from 'react';
import type { Contact } from '../../types/Contact';

type FormData = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  birthday: string;
};

type ContactFormProps = {
  defaultValues?: Contact;
  onSubmit?: (data: FormData) => void;
  submitLabel?: string;
};

const empty: FormData = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  birthday: '',
};

const toFormData = (c?: Contact): FormData => ({
  firstName: c?.firstName ?? '',
  lastName: c?.lastName ?? '',
  phone: c?.phone ?? '',
  email: c?.email ?? '',
  birthday: c?.birthday ?? '',
});

function normalizeFRPhone(raw: string): string {
  if (!raw) return '';
  let digits = (raw.match(/\d/g) || []).join('');
  if (digits.startsWith('0033')) {
    digits = '0' + digits.slice(4);
  } else if (digits.startsWith('33')) {
    digits = '0' + digits.slice(2);
  }
  if (digits.length === 10 && digits[0] === '0') {
    return digits.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
  }
  return digits;
}

type Errors = {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  birthday?: string;
};

const ContactForm = ({ defaultValues, onSubmit, submitLabel = 'Valider' }: ContactFormProps) => {
  const [form, setForm] = useState<FormData>(toFormData(defaultValues));
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    setForm(toFormData(defaultValues));
    setErrors({});
  }, [defaultValues]);

  const update = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const onPhoneBlur = () => {
    const formatted = normalizeFRPhone(form.phone);
    setForm(f => ({ ...f, phone: formatted }));
  };

  const validate = (): boolean => {
    const next: Errors = {};

    if (!form.firstName.trim()) next.firstName = 'Prénom requis.';
    if (!form.lastName.trim()) next.lastName = 'Nom requis.';

    if (!form.phone.trim()) {
      next.phone = 'Téléphone requis.';
    } else {
      const digits = (form.phone.match(/\d/g) || []).join('');
      if (!(digits.length === 10 && digits.startsWith('0'))) {
        next.phone = 'Le numéro doit contenir 10 chiffres (format FR).';
      }
    }

    if (!form.email.trim()) {
      next.email = 'Email requis.';
    } else {
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!pattern.test(form.email)) {
        next.email = 'Email invalide.';
      }
    }

    if (!form.birthday.trim()) {
      next.birthday = 'Date d’anniversaire requise.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const normalizedPhone = normalizeFRPhone(form.phone);
    const payload: FormData = { ...form, phone: normalizedPhone };

    setForm(payload);

    if (!validate()) return;

    onSubmit?.(payload);

    if (!defaultValues) {
      setForm(empty);
      setErrors({});
    }
  };

  return (
    <section className="max-w-xl mx-auto bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-center text-slate-700 mb-6">
        {submitLabel === 'Enregistrer' ? 'Éditer le contact' : 'Ajouter un contact'}
      </h2>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-slate-600 mb-1">
            Prénom <span className="text-red-500">*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            value={form.firstName}
            onChange={update}
            className={`block w-full rounded-md border px-3 py-2 ${
              errors.firstName ? 'border-red-400' : 'border-gray-300'
            }`}
          />
          {errors.firstName && <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>}
        </div>

        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-slate-600 mb-1">
            Nom <span className="text-red-500">*</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            value={form.lastName}
            onChange={update}
            className={`block w-full rounded-md border px-3 py-2 ${
              errors.lastName ? 'border-red-400' : 'border-gray-300'
            }`}
          />
          {errors.lastName && <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-600 mb-1">
            Téléphone <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={update}
            onBlur={onPhoneBlur}
            className={`block w-full rounded-md border px-3 py-2 ${
              errors.phone ? 'border-red-400' : 'border-gray-300'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-600 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={update}
            className={`block w-full rounded-md border px-3 py-2 ${
              errors.email ? 'border-red-400' : 'border-gray-300'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="birthday" className="block text-sm font-medium text-slate-600 mb-1">
            Date d'anniversaire <span className="text-red-500">*</span>
          </label>
          <input
            id="birthday"
            name="birthday"
            type="date"
            required
            value={form.birthday}
            onChange={update}
            className={`block w-full rounded-md border px-3 py-2 ${
              errors.birthday ? 'border-red-400' : 'border-gray-300'
            }`}
          />
          {errors.birthday && <p className="mt-1 text-xs text-red-600">{errors.birthday}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-blue-500 py-3 text-white font-semibold hover:bg-blue-600"
        >
          {submitLabel}
        </button>
      </form>
    </section>
  );
};

export default ContactForm;
