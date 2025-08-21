interface NameFilterProps {
  nameFilter: string;
  setNameFilter: (value: string) => void;
}

export function NameFilter({ nameFilter, setNameFilter }: NameFilterProps) {
  return (
    <div className="flex flex-col">
      <label className="mb-1 text-sm font-semibold text-gray-700 dark:text-zinc-400">
        Filter by LastName or FirstName
      </label>
      <input
        type="text"
        value={nameFilter}
        onChange={(e) => setNameFilter(e.target.value)}
        placeholder="Enter (part of) name"
        className="w-full flex-1 appearance-none rounded-xl border-2 border-gray-300 px-3 py-3 text-sm focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none dark:border-zinc-600 dark:bg-black"
        aria-label="Filter by last name"
      />
    </div>
  );
}
