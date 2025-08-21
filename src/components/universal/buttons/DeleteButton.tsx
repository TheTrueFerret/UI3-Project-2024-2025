interface DeleteButtonProps {
  onClick: () => void;
  ariaLabel?: string;
}

export function DeleteButton({ onClick, ariaLabel }: DeleteButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onClick?.();
  };

  return (
    <button
      className="pointer-events-auto flex cursor-pointer flex-col justify-center rounded-xl bg-rose-600 p-2 shadow-md transition-all duration-150 group-hover:opacity-100 hover:bg-rose-700 sm:opacity-0"
      onClick={handleClick}
      aria-label={ariaLabel || "Delete"}
    >
      <span className="icon-[material-symbols--delete-outline-rounded] h-5 w-5 bg-white" />
    </button>
  );
}
