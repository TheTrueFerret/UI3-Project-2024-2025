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
      className="pointer-events-auto cursor-pointer sm:opacity-0 rounded-xl flex flex-col justify-center shadow-md bg-rose-600 hover:bg-rose-700 p-2 group-hover:opacity-100 transition-all duration-150"
      onClick={handleClick}
      aria-label={ariaLabel || "Delete"}
    >
      <span className="icon-[material-symbols--delete-outline-rounded] h-5 w-5 bg-white" />
    </button>
  );
}
