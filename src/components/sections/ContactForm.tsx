'use client';

import { useState } from 'react';
import { contactForm } from '@/content/contact';
import { contactEmail } from '@/content/site';
import { Icon } from '@/components/ui/Icon';

type FieldName = 'firstName' | 'lastName' | 'email' | 'phone' | 'message';
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const initialValues: FormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: '',
};

type FieldProps = {
  id: FieldName;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
  autoComplete?: string;
  onChange: (name: FieldName, value: string) => void;
};

function Field({
  id,
  label,
  placeholder,
  value,
  error,
  type = 'text',
  textarea = false,
  required = false,
  autoComplete,
  onChange,
}: FieldProps) {
  const shared =
    'mt-2 w-full border-b border-ink-20 bg-transparent py-3 text-base text-white placeholder:text-grey-50 focus:border-white focus:outline-none';
  const describedBy = error ? `${id}-error` : undefined;

  return (
    <div>
      <label htmlFor={id} className="text-[13px] font-medium text-white">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={id}
          rows={4}
          required={required}
          value={value}
          onChange={(event) => onChange(id, event.target.value)}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={shared}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          required={required}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(id, event.target.value)}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={shared}
        />
      )}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.firstName.trim()) errors.firstName = 'Please enter your first name.';
  if (!values.lastName.trim()) errors.lastName = 'Please enter your last name.';

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.message.trim()) errors.message = 'Please enter a message.';

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState('');

  const handleChange = (name: FieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    setStatus('');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = Object.keys(nextErrors)[0];
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const subject = `Photography inquiry from ${values.firstName} ${values.lastName}`.trim();
    const body = [
      `Name: ${values.firstName} ${values.lastName}`.trim(),
      `Email: ${values.email}`,
      values.phone ? `Phone: ${values.phone}` : null,
      '',
      'Message:',
      values.message,
    ]
      .filter((line) => line !== null)
      .join('\n');

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(
      'Your email app should open with the message prepared. If it does not, use the direct email link below.',
    );
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
      <Field
        id="firstName"
        label={contactForm.fields.firstName}
        placeholder={contactForm.placeholders.firstName}
        autoComplete="given-name"
        value={values.firstName}
        error={errors.firstName}
        onChange={handleChange}
        required
      />
      <Field
        id="lastName"
        label={contactForm.fields.lastName}
        placeholder={contactForm.placeholders.lastName}
        autoComplete="family-name"
        value={values.lastName}
        error={errors.lastName}
        onChange={handleChange}
        required
      />
      <Field
        id="email"
        label={contactForm.fields.email}
        placeholder={contactForm.placeholders.email}
        type="email"
        autoComplete="email"
        value={values.email}
        error={errors.email}
        onChange={handleChange}
        required
      />
      <Field
        id="phone"
        label={contactForm.fields.phone}
        placeholder={contactForm.placeholders.phone}
        type="tel"
        autoComplete="tel"
        value={values.phone}
        error={errors.phone}
        onChange={handleChange}
      />
      <div className="sm:col-span-2">
        <Field
          id="message"
          label={contactForm.fields.message}
          placeholder={contactForm.placeholders.message}
          textarea
          value={values.message}
          error={errors.message}
          onChange={handleChange}
          required
        />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="group inline-flex items-center gap-4 text-[32px] leading-none font-semibold text-white transition-colors hover:text-grey-90 sm:text-[40px] md:text-[58px]"
        >
          {contactForm.submit}
          <span className="flex h-12 w-20 items-center justify-center rounded-full bg-purple-55 transition-colors group-hover:bg-purple-60 md:h-[66px] md:w-[130px]">
            <Icon name="arrow-up-right" className="h-5 w-5" />
          </span>
        </button>
      </div>

      {status ? (
        <p
          role="status"
          aria-live="polite"
          className="rounded-card border border-ink-20 bg-ink-06 p-4 text-sm text-grey-70 sm:col-span-2"
        >
          {status}{' '}
          <a
            href={`mailto:${contactEmail}`}
            className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
          >
            {contactEmail}
          </a>
        </p>
      ) : null}
    </form>
  );
}
