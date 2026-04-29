export function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4">
      <div className="bg-gray-100 p-6 rounded-full">
         <span className="text-4xl">🚧</span>
      </div>
      <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
      <p className="text-gray-500 max-w-md">
        This module is currently under development as part of the Phase 2 rollout.
      </p>
    </div>
  );
}
