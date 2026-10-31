export default function Modal({ title, open, onClose, onConfirm, confirmLabel, isPending, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.4)" }}>
      <div className="card w-full max-w-xl">
        <h2 className="text-lg font-semibold">{title}</h2>
        <div className="mt-4">{children}</div>
        <div className="mt-6 flex justify-end gap-3">
          <button className="btn btn-ghost" type="button" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" type="button" onClick={onConfirm} disabled={isPending}>
            {isPending ? "Saving…" : (confirmLabel || "Save")}
          </button>
        </div>
      </div>
    </div>
  );
}
