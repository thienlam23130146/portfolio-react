import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'pulsoicon-react';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(e) {
    const { name, value } = e.target;
    setSent(false);
    setForm((old) => ({ ...old, [name]: value }));
    if (errors[name]) {
      setErrors((old) => {
        const next = { ...old };
        delete next[name];
        return next;
      });
    }
  }

  function validate(values) {
    const next = {};
    if (!values.name.trim()) {
      next.name = 'Chưa nhập họ tên';
    }
    if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Email chưa hợp lệ';
    }
    if (!values.message.trim()) {
      next.message = 'Chưa nhập nội dung lời nhắn';
    }
    return next;
  }

  function submit(e) {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);

    if (Object.keys(next).length === 0) {
      setSent(true);
      setForm(INITIAL_FORM);
    } else {
      setSent(false);
    }
  }

  return (
    <form
      className="contact space-y-4 text-left"
      onSubmit={submit}
      noValidate
    >
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Họ tên
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Nguyễn Văn A"
          value={form.name}
          onChange={update}
          aria-invalid={Boolean(errors.name)}
          className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/90 dark:text-slate-100 dark:placeholder:text-slate-500 ${
            errors.name
              ? 'border-red-500 focus:ring-red-500/30'
              : 'border-slate-200 focus:border-amber-500 focus:ring-amber-500/20 dark:border-slate-700 dark:focus:border-amber-400'
          }`}
        />
        {errors.name && (
          <p className="error mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
            <AlertCircle size={14} strokeWidth={2} />
            <span>{errors.name}</span>
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="ban@example.com"
          value={form.email}
          onChange={update}
          aria-invalid={Boolean(errors.email)}
          className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/90 dark:text-slate-100 dark:placeholder:text-slate-500 ${
            errors.email
              ? 'border-red-500 focus:ring-red-500/30'
              : 'border-slate-200 focus:border-amber-500 focus:ring-amber-500/20 dark:border-slate-700 dark:focus:border-amber-400'
          }`}
        />
        {errors.email && (
          <p className="error mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
            <AlertCircle size={14} strokeWidth={2} />
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Lời nhắn
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Nội dung bạn muốn trao đổi..."
          value={form.message}
          onChange={update}
          aria-invalid={Boolean(errors.message)}
          className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/90 dark:text-slate-100 dark:placeholder:text-slate-500 ${
            errors.message
              ? 'border-red-500 focus:ring-red-500/30'
              : 'border-slate-200 focus:border-amber-500 focus:ring-amber-500/20 dark:border-slate-700 dark:focus:border-amber-400'
          }`}
        />
        {errors.message && (
          <p className="error mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
            <AlertCircle size={14} strokeWidth={2} />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="pt-1">
        <button
          type="submit"
          className="button inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
        >
          <Send size={16} strokeWidth={2} />
          <span>Gửi</span>
        </button>
      </div>

      {sent && (
        <div
          role="status"
          className="ok flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
        >
          <CheckCircle2 size={18} strokeWidth={2} className="shrink-0" />
          <span>Đã gửi. Cảm ơn bạn!</span>
        </div>
      )}
    </form>
  );
}

export default ContactForm;