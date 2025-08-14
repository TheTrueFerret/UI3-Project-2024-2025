interface ModalProps {
  title?: string;
  children: React.ReactNode;
  onClose: () => void;
}

export function Modal({ title, children, onClose }: ModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className="relative z-10 w-full max-w-xl bg-white shadow-2xl
                   rounded-3xl p-6"
      >
        {title ? (
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-neutral-900">{title}</h2>
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
}
