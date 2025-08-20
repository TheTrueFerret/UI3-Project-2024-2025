
interface NameFilterProps {
  nameFilter: string;
  setNameFilter: (value: string) => void;
}

export function NameFilter({ nameFilter, setNameFilter }: NameFilterProps) {

  return (
    <div className="flex h-full w-full flex-col items-start justify-center">
      <label className="mb-1 text-sm font-semibold text-neutral-600">Filter by: LastName or FirstName</label>
      <input
        type="text"
        value={nameFilter}
        onChange={(e) => setNameFilter(e.target.value)}
        placeholder="Enter (part of) name"
        className="w-full rounded-xl border px-3 py-2 text-sm"
        aria-label="Filter by last name"
      />
    </div>
  );
}
