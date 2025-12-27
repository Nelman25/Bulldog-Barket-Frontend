export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen min-w-screen bg-gray-50 dark:bg-gray-900 flex justify-center items-center">
      <div className="grid grid-cols-1 sm:grid-cols-2 w-full max-w-7xl shadow-2xl rounded-2xl">
        {children}
      </div>
    </div>
  );
}
