import { useEffect, useState } from 'react';
import type { Contact } from '../../types/Contact';
import FormField from '../molecules/FormField';
import Button from '../atoms/Button';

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

function normalizeFRPhone(raw: string) {
  let digits = (raw.match(/\d/g) || []).join('');
  if (digits.startsWith('0033')) digits = '0' + digits.slice(4);
  else if (digits.startsWith('33')) digits = '0' + digits.slice(2);
  if (digits.length === 10 && digits.startsWith('0')) {
    return digits.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
  }
  return digits;
}

type Errors = Partial<Record<keyof FormData, string>>;

function ContactForm({ defaultValues, onSubmit, submitLabel = 'Valider' }: ContactFormProps) {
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
    setForm(f => ({ ...f, phone: normalizeFRPhone(f.phone) }));
  };

  const validate = () => {
    const next: Errors = {};

    if (!form.firstName.trim()) next.firstName = 'Prénom requis.';
    if (!form.lastName.trim()) next.lastName = 'Nom requis.';
    if (!form.phone.trim()) next.phone = 'Téléphone requis.';
    else {
      const digits = (form.phone.match(/\d/g) || []).join('');
      if (!(digits.length === 10 && digits.startsWith('0'))) {
        next.phone = 'Le numéro doit contenir 10 chiffres.';
      }
    }
    if (!form.email.trim()) next.email = 'Email requis.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Email invalide.';
    if (!form.birthday.trim()) next.birthday = 'Date d’anniversaire requise.';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = { ...form, phone: normalizeFRPhone(form.phone) };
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

      <form className="space-y-5" onSubmit={submit}>
        <FormField
          id="firstName"
          label="Prénom"
          required
          value={form.firstName}
          error={errors.firstName}
          onChange={update}
        />

        <FormField
          id="lastName"
          label="Nom"
          required
          value={form.lastName}
          error={errors.lastName}
          onChange={update}
        />

        <FormField
          id="phone"
          label="Téléphone"
          required
          value={form.phone}
          error={errors.phone}
          onChange={update}
          onBlur={onPhoneBlur}
          type="tel"
        />

        <FormField
          id="email"
          label="Email"
          required
          value={form.email}
          error={errors.email}
          onChange={update}
          type="email"
        />

        <FormField
          id="birthday"
          label="Date d'anniversaire"
          required
          value={form.birthday}
          error={errors.birthday}
          onChange={update}
          type="date"
        />

        <Button type="submit">{submitLabel}</Button>
      </form>
    </section>
  );
}

export default ContactForm;
