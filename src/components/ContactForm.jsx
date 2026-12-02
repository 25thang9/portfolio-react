
import { useCallback, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.js';
import Toast from './Toast.jsx';

const FORM_ENDPOINT = 'https://formspree.io/f/xljbqwvg';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

const inputClass = `
  w-full rounded-xl
  border border-brand-200
  bg-white px-4 py-3
  text-sm text-slate-700
  outline-none transition-all duration-300
  focus:border-brand-500
  focus:ring-2 focus:ring-brand-300/30
  disabled:cursor-not-allowed
  disabled:opacity-60
  dark:border-brand-800/60
  dark:bg-slate-950/60
  dark:text-slate-200
`;

const labelClass = `
  mb-2 block text-sm font-semibold
  text-slate-700 dark:text-slate-300
`;

export default function ContactForm() {
  const { t } = useLanguage();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);

  const submitting = useRef(false);
  const toastId = useRef(0);

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  function showToast(type) {
    toastId.current += 1;

    setToast({
      id: toastId.current,
      type,
    });
  }

  const messages = {
    name: t(
      'Vui lòng nhập họ tên.',
      'Please enter your full name.'
    ),

    email: t(
      'Email không hợp lệ.',
      'Please enter a valid email address.'
    ),

    message: t(
      'Nội dung phải có ít nhất 10 ký tự.',
      'Your message must be at least 10 characters long.'
    ),
  };

  function update(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: false,
    }));
  }

  function validate() {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = true;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = true;
    }

    if (form.message.trim().length < 10) {
      nextErrors.message = true;
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  async function submit(event) {
    event.preventDefault();

    if (submitting.current) return;

    if (!validate()) {
      showToast('warning');
      return;
    }

    const data = new FormData(event.currentTarget);

    data.set('name', form.name.trim());
    data.set('email', form.email.trim());
    data.set('message', form.message.trim());
    data.set('subject', 'New message from VTTT Portfolio');

    submitting.current = true;
    setSending(true);
    closeToast();

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: data,
      });

      if (response.status === 429) {
        showToast('rate-limit');
        return;
      }

      if (!response.ok) {
        showToast('error');
        return;
      }

      showToast('success');

      setForm({ ...initialForm });
      setErrors({});

    } catch {
      showToast('error');

    } finally {
      submitting.current = false;
      setSending(false);
    }
  }

  return (
    <>
      <form
        onSubmit={submit}
        noValidate
        aria-busy={sending}
        className="
          contact-form max-w-2xl space-y-5
          rounded-2xl border border-brand-100
          bg-white p-6 shadow-sm sm:p-8
          dark:border-brand-900/60
          dark:bg-slate-900/85
        "
      >
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          hidden
        />

        <div>
          <label
            htmlFor="name"
            className={labelClass}
          >
            {t('Họ và tên', 'Full name')}

            <span className="ml-1 text-pink-500">
              *
            </span>
          </label>

          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={update}
            autoComplete="name"
            placeholder={t(
              'Nhập họ và tên của bạn',
              'Enter your full name'
            )}
            required
            maxLength={100}
            disabled={sending}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={
              errors.name ? 'name-error' : undefined
            }
            className={`
              ${inputClass}
              ${errors.name ? 'border-red-400' : ''}
            `}
          />

          {errors.name && (
            <p
              id="name-error"
              className="mt-2 text-sm text-red-600 dark:text-red-300"
            >
              {messages.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className={labelClass}
          >
            Email

            <span className="ml-1 text-pink-500">
              *
            </span>
          </label>

          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={update}
            autoComplete="email"
            placeholder="example@email.com"
            required
            maxLength={254}
            disabled={sending}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? 'email-error' : undefined
            }
            className={`
              ${inputClass}
              ${errors.email ? 'border-red-400' : ''}
            `}
          />

          {errors.email && (
            <p
              id="email-error"
              className="mt-2 text-sm text-red-600 dark:text-red-300"
            >
              {messages.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="message"
            className={labelClass}
          >
            {t('Nội dung', 'Message')}

            <span className="ml-1 text-pink-500">
              *
            </span>
          </label>

          <textarea
            id="message"
            name="message"
            rows={6}
            value={form.message}
            onChange={update}
            placeholder={t(
              'Bạn muốn trao đổi với mình về điều gì?',
              'What would you like to discuss?'
            )}
            required
            minLength={10}
            maxLength={1000}
            disabled={sending}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message
                ? 'message-error'
                : undefined
            }
            className={`
              ${inputClass}
              resize-y
              ${errors.message ? 'border-red-400' : ''}
            `}
          />

          <div className="mt-2 flex items-start justify-between gap-3">
            <div>
              {errors.message && (
                <p
                  id="message-error"
                  className="text-sm text-red-600 dark:text-red-300"
                >
                  {messages.message}
                </p>
              )}
            </div>

            <span
              className={`
                shrink-0 text-xs
                ${
                  form.message.length >= 1000
                    ? 'text-red-500'
                    : 'text-slate-400'
                }
              `}
            >
              {form.message.length}/1000
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={sending}
          className="
            inline-flex cursor-pointer
            items-center justify-center gap-2
            rounded-xl bg-gradient-to-r
            from-brand-700 to-pink-600
            px-6 py-3.5 font-semibold text-white
            transition-all duration-300
            hover:-translate-y-0.5
            hover:shadow-lg
            disabled:cursor-not-allowed
            disabled:opacity-60
            disabled:transform-none
            dark:from-brand-300
            dark:to-pink-300
            dark:text-slate-950
            motion-reduce:transform-none
          "
        >
          {sending ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="h-5 w-5 motion-safe:animate-spin"
            >
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="3"
                opacity="0.25"
              />

              <path
                d="M12 3a9 9 0 0 1 9 9"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <path d="m22 2-7 20-4-9-9-4 20-7Z" />
              <path d="M22 2 11 13" />
            </svg>
          )}

          {sending
            ? t('Đang gửi...', 'Sending...')
            : t('Gửi tin nhắn', 'Send message')}
        </button>

        <p className="text-xs leading-6 text-slate-500 dark:text-slate-400">
          {t(
            'Thông tin bạn nhập sẽ được chuyển qua Formspree để gửi nội dung liên hệ đến mình.',
            'Your information will be processed by Formspree to deliver your message to me.'
          )}
        </p>
      </form>

      <Toast
        toast={toast}
        onClose={closeToast}
        duration={5000}
      />
    </>
  );
}
