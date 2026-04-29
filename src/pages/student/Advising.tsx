import { CheckSquare, TriangleAlert, Settings } from 'lucide-react';
import { Button } from '../../components/ui/button';

export function Advising() {
  return (
    <div className="min-h-screen bg-[#F3F4F6] p-6 relative">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-0.5 rounded border border-gray-700">
            <CheckSquare className="h-5 w-5 text-gray-800" />
        </div>
        <h1 className="text-xl font-bold text-gray-800">Course Advising</h1>
      </div>

      {/* Info Alert */}
      <div className="bg-white border-l-[3px] border-orange-400 p-4 rounded shadow-sm flex items-center gap-3">
        <TriangleAlert className="h-5 w-5 text-orange-400 shrink-0 fill-orange-100" />
        <span className="text-sm font-bold text-orange-400">
          Info: Your advising start time is not yet declared. For more information contact your coordinator.
        </span>
      </div>
    </div>
  );
}
