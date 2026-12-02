
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '../context/LanguageContext.js';

const styles = {
  success: {
    icon: 'text-emerald-500',
    border: 'border-emerald-300 dark:border-emerald-800',
    background: 'bg-emerald-100 dark:bg-emerald-900/30',
    progress: 'bg-emerald-500',
  },
  error: {
    icon: 'text-red-500',
    border: 'border-red-300 dark:border-red-800',
    background: 'bg-red-100 dark:bg-red-900/30',
    progress: 'bg-red-500',
  },
  warning: {
    icon: 'text-amber-500',
    border: 'border-amber-300 dark:border-amber-800',
    background: 'bg-amber-100 dark:bg-amber-900/30',
    progress: 'bg-amber-500',
  },
};

function ToastIcon({ type }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />

      {type === 'success' && (
        <path d="m8 12 3 3 5-6" />
      )}

      {type === 'error' && (
        <path d="m9 9 6 6m0-6-6 6" />
      )}

      {type === 'warning' && (
        <>
          <path d="M12 7v6" />
          <path d="M12 16h.01" />
        </>
      )}
    </svg>
  );
}

export default function Toast({
  toast,
  onClose,
  duration = 5000,
}) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(onClose, duration);

    return () => clearTimeout(timer);
  }, [toast, onClose, duration]);

  if (!toast) return null;

  const messages = {
    success: {
      title: t(
        'Gửi tin nhắn thành công!',
        'Message sent successfully!'
      ),
      message: t(
        'Cảm ơn bạn đã liên hệ. Mình sẽ phản hồi sớm nhất có thể.',
        'Thank you for reaching out. I will get back to you soon.'
      ),
    },

    error: {
      title: t(
        'Không thể xác nhận đã gửi',
        'Unable to confirm submission'
      ),
      message: t(
        'Vui lòng kiểm tra kết nối và thử lại.',
        'Please check your connection and try again.'
      ),
    },

    warning: {
      title: t(
        'Thông tin chưa hợp lệ',
        'Invalid information'
      ),
      message: t(
        'Vui lòng kiểm tra thông tin đã nhập.',
        'Please check the information you entered.'
      ),
    },

    'rate-limit': {
      title: t(
        'Đã đạt giới hạn gửi',
        'Submission limit reached'
      ),
      message: t(
        'Vui lòng thử lại sau.',
        'Please try again later.'
      ),
    },
  };

  const type =
    toast.type === 'rate-limit'
      ? 'warning'
      : toast.type;

  const style = styles[type] || styles.warning;
  const content = messages[toast.type];

  if (!content) return null;

  return createPortal(
    <div
      key={toast.id}
      role={type === 'success' ? 'status' : 'alert'}
      className={`
        fixed right-4 top-24 z-[100]
        w-[calc(100%-2rem)] max-w-sm
        overflow-hidden rounded-2xl
        border bg-white shadow-xl
        sm:right-6
        dark:bg-slate-900
        ${style.border}
        motion-safe:animate-[toast-enter_0.3s_ease-out]
      `}
    >
      <style>{`
        @keyframes toast-enter {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes toast-progress {
          from {
            transform: scaleX(1);
          }
          to {
            transform: scaleX(0);
          }
        }
      `}</style>

      <div className="flex items-start gap-3 p-4">
        <div
          className={`
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl
            ${style.icon}
            ${style.background}
          `}
        >
          <ToastIcon type={type} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="mb-1 text-sm font-bold text-slate-800 dark:text-slate-100">
            {content.title}
          </h3>

          <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
            {content.message}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t(
            'Đóng thông báo',
            'Close notification'
          )}
          className="
            flex h-7 w-7 shrink-0
            cursor-pointer items-center justify-center
            rounded-lg text-slate-400
            transition-colors
            hover:bg-slate-100
            hover:text-slate-700
            dark:hover:bg-slate-800
            dark:hover:text-slate-200
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </div>

      <div className="h-1 bg-slate-100 dark:bg-slate-800">
        <div
          className={`
            h-full origin-left
            ${style.progress}
            motion-safe:animate-[toast-progress_var(--toast-duration)_linear_forwards]
          `}
          style={{
            '--toast-duration': `${duration}ms`,
          }}
        />
      </div>
    </div>,
    document.body
  );
}
