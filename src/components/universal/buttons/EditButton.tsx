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
      className="z-20 pointer-events-auto cursor-pointer sm:opacity-0 rounded-xl flex flex-col justify-center shadow-md bg-indigo-600 hover:bg-indigo-700 p-2 group-hover:opacity-100 transition-all duration-150"
      onClick={handleClick}
      aria-label={ariaLabel || "Edit"}
    >
      <span className="icon-[material-symbols--edit-rounded] h-5 w-5 bg-white" />
    </button>
  );
}
