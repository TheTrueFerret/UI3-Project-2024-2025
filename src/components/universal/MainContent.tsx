interface MainContentProps {
  children?: React.ReactNode;
}

export function MainContent({ children }: MainContentProps) {
  return (
    <div className="h-screen overflow-hidden overflow-y-auto">
      <div className="flex flex-col max-w-7xl mx-auto p-2 lg:p-16">
        {children}
      </div>
    </div>
  );
}
