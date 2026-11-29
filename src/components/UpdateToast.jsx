
"use client";

export default function UpdateToast({
  notification,
  onClose,
}) {
  if (!notification) return null;

  return (
    <div
      key={notification.id}
      role="status"
      aria-live="polite"
      className="
        fixed bottom-5 right-5 left-5
        z-[9999]
        sm:left-auto
        sm:w-[380px]
        animate-toast-in
      "
    >
      <div
        className="
          overflow-hidden
          rounded-xl
          border border-neutral-200
          bg-white
          shadow-xl
        "
      >
        <div className="flex items-start gap-3 p-4">

          {/* ICON */}
          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-full
              bg-brand-soft
              text-brand-ink
            "
          >
            <i className="bi bi-check-circle-fill text-xl" />
          </div>

          {/* CONTENT */}
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-bold">
              {notification.title}
            </h3>

            <p
              className="
                mt-1
                max-h-40
                overflow-y-auto
                whitespace-pre-line
                text-xs
                leading-relaxed
                text-muted
              "
            >
              {notification.message}
            </p>

            <div className="mt-2 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />

              <span className="text-[10px] text-muted">
                Baru saja · Data tersinkronisasi
              </span>
            </div>
          </div>

          {/* CLOSE */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup notifikasi"
            className="
              shrink-0
              rounded-md
              p-1
              text-neutral-400
              transition-colors
              hover:bg-neutral-100
              hover:text-neutral-700
            "
          >
            <i className="bi bi-x-lg text-xs" />
          </button>
        </div>

        {/* PROGRESS BAR */}
        <div className="h-[3px] bg-brand-soft">
          <div
            className="
              h-full
              bg-brand
              animate-toast-progress
            "
          />
        </div>
      </div>
    </div>
  );
}
