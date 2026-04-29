export function Footer() {
    return (
      <footer className="border-t bg-gray-50 px-6 py-4 text-xs text-gray-500">
        <div className="flex flex-col items-center justify-between gap-2 md:flex-row">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-gray-700">RizQara University Portal</span>
            <span>v2.4.0 (Enterprise)</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-maroon-800 hover:underline">Support</a>
            <a href="#" className="hover:text-maroon-800 hover:underline">Privacy Policy</a>
            <span>Last Login: {new Date().toLocaleString()}</span>
          </div>
        </div>
      </footer>
    );
  }
