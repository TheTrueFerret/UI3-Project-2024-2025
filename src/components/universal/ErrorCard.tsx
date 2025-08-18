


export function ErrorCard() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4">
      <h1 className="text-2xl font-bold text-red-600">Error</h1>
      <p className="mt-2 text-gray-700">An unexpected error has occurred.</p>
      <p className="mt-2 text-gray-500">Please try again later.</p>
    </div>
  );
}