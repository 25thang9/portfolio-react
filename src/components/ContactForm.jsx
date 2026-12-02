import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.js';

export default function ContactForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [validated, setValidated] = useState(false);
  const messages = {
    name: t('Chưa nhập họ tên', 'Please enter your full name.'),
    email: t('Email chưa hợp lệ', 'Please enter a valid email address.'),
    message: t('Nội dung phải có ít nhất 10 ký tự', 'Your message must be at least 10 characters long.'),
  };
  function update(event) {
    const { name, value } = event.target;
    setForm((old) => ({ ...old, [name]: value }));
    setErrors((old) => ({ ...old, [name]: false }));
    setValidated(false);
  }
  function submit(event) {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = true;
    if (form.message.trim().length < 10) next.message = true;
    setErrors(next);
    setValidated(Object.keys(next).length === 0);
  }
  const inputClass = 'w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-300/30 dark:border-brand-800/60 dark:bg-slate-950/60 dark:text-slate-200';
  const labelClass = 'mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300';
  return <form className="contact-form max-w-2xl space-y-5 rounded-2xl border border-brand-100 bg-white p-6 dark:border-brand-900/60 dark:bg-slate-900/85" onSubmit={submit} noValidate>
    <div><label htmlFor="name" className={labelClass}>{t('Họ tên', 'Full name')}</label><input id="name" name="name" value={form.name} onChange={update} autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} className={inputClass} />{errors.name && <p id="name-error" role="alert" className="form-status error mt-2 text-sm text-red-600 dark:text-red-300">{messages.name}</p>}</div>
    <div><label htmlFor="email" className={labelClass}>Email</label><input id="email" name="email" type="email" value={form.email} onChange={update} autoComplete="email" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} className={inputClass} />{errors.email && <p id="email-error" role="alert" className="form-status error mt-2 text-sm text-red-600 dark:text-red-300">{messages.email}</p>}</div>
    <div><label htmlFor="message" className={labelClass}>{t('Nội dung', 'Message')}</label><textarea id="message" name="message" rows={5} value={form.message} onChange={update} required minLength={10} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} className={`${inputClass} resize-y`} />{errors.message && <p id="message-error" role="alert" className="form-status error mt-2 text-sm text-red-600 dark:text-red-300">{messages.message}</p>}</div>
    <button type="submit" className="cursor-pointer rounded-xl bg-gradient-to-r from-brand-700 to-pink-600 px-5 py-3 font-semibold text-white transition hover:shadow-lg dark:from-brand-300 dark:to-pink-300 dark:text-slate-950">{t('Kiểm tra thông tin', 'Validate message')}</button>
    {validated && <p role="status" className="form-status mt-3 text-sm text-brand-700 dark:text-brand-300">{t('Thông tin hợp lệ. Biểu mẫu chưa kết nối dịch vụ gửi email.', 'Your message is valid. Email delivery is not connected yet.')}</p>}
  </form>;
}
