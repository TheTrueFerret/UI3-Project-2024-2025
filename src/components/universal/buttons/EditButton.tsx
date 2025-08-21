interface DeleteButtonProps {
  onClick: () => void;
  ariaLabel?: string;
}

export function EditButton({ onClick, ariaLabel }: DeleteButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onClick?.();
  };

  return (
    <button
      className="pointer-events-auto z-20 flex cursor-pointer flex-col justify-center rounded-xl bg-indigo-600 p-2 shadow-md transition-all duration-150 group-hover:opacity-100 hover:bg-indigo-700 sm:opacity-0"
      onClick={handleClick}
      aria-label={ariaLabel || "Edit"}
    >
      <span className="icon-[material-symbols--edit-rounded] h-5 w-5 bg-white" />
    </button>
  );
}
