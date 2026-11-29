export default function Loading() {
  return (
    <div className="
      fixed inset-0 z-50
      flex items-center justify-center
      bg-[var(--color-background)]
    ">
      <div
        className="spinner-border"
        style={{
          width: "2.5rem",
          height: "2.5rem",
          color: "var(--color-brand)",
          borderWidth: "3px",
        }}
        role="status"
        aria-label="Memuat"
      />
    </div>
  );
}