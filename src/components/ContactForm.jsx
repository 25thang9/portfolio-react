import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(e) {
    const { name, value } = e.target;

    setForm((old) => ({
      ...old,
      [name]: value,
    }));

    setSent(false);
  }

  function submit(e) {
    e.preventDefault();

    const next = {};

    if (!form.name.trim()) {
      next.name = 'Chưa nhập họ tên';
    }

    if (!form.email.includes('@')) {
      next.email = 'Email chưa hợp lệ';
    }

    if (form.message.trim().length < 10) {
      next.message = 'Nội dung phải có ít nhất 10 ký tự';
    }

    setErrors(next);

    if (Object.keys(next).length === 0) {
      setSent(true);
    } else {
      setSent(false);
    }
  }

  const inputClass =
    'w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-brand-400 dark:focus:ring-brand-900/30';

  return (
    <form
      onSubmit={submit}
      noValidate
      className="grid max-w-3xl gap-3 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <label
        htmlFor="name"
        className="font-bold text-slate-900 dark:text-slate-100"
      >
        Họ tên
      </label>

      <input
        id="name"
        name="name"
        value={form.name}
        onChange={update}
        className={inputClass}
      />

      {errors.name && (
        <p className="text-sm font-bold text-red-600 dark:text-red-400">
          {errors.name}
        </p>
      )}

      <label
        htmlFor="email"
        className="mt-2 font-bold text-slate-900 dark:text-slate-100"
      >
        Email
      </label>

      <input
        id="email"
        name="email"
        type="email"
        value={form.email}
        onChange={update}
        className={inputClass}
      />

      {errors.email && (
        <p className="text-sm font-bold text-red-600 dark:text-red-400">
          {errors.email}
        </p>
      )}

      <label
        htmlFor="message"
        className="mt-2 font-bold text-slate-900 dark:text-slate-100"
      >
        Nội dung
      </label>

      <textarea
        id="message"
        name="message"
        rows="5"
        value={form.message}
        onChange={update}
        className={`${inputClass} resize-y`}
      />

      {errors.message && (
        <p className="text-sm font-bold text-red-600 dark:text-red-400">
          {errors.message}
        </p>
      )}

  <button
  type="submit"
  className="
    mt-3 inline-flex min-h-10 w-fit
    items-center justify-center
    rounded-xl bg-brand-500
    px-5 py-2 text-base font-semibold
    text-slate-950 shadow-sm
    transition
    hover:-translate-y-0.5 hover:brightness-95
    focus:outline-none focus:ring-4 focus:ring-brand-300
    motion-reduce:transition-none
    motion-reduce:hover:translate-y-0
  "
>
  Gửi
</button>

      {sent && (
        <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
          Gửi thành công!
        </p>
      )}
    </form>
  );
}