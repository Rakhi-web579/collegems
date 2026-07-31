import { Clock, FileText, Book, Trash2 } from 'lucide-react';
import { useRecentViews } from '../hooks/useRecentViews';
import { Link } from 'react-router-dom'; // Assuming you use react-router

export default function RecentlyViewed() {
  const { recentItems, clearHistory } = useRecentViews();

  if (recentItems.length === 0) {
    return null; // Don't show anything if history is empty
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm w-full max-w-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-700">
          <Clock className="w-4 h-4" />
          <h3 className="text-sm font-semibold">Recently Viewed</h3>
        </div>
        <button 
          onClick={clearHistory}
          className="text-xs text-gray-400 hover:text-red-600 flex items-center gap-1 transition-colors"
        >
          <Trash2 className="w-3 h-3" /> Clear
        </button>
      </div>

      {/* List */}
      <div className="flex flex-col">
        {recentItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 border-b border-gray-50 last:border-0 transition-colors group"
          >
            {/* Dynamic Icon based on type */}
            <div className={`p-2 rounded-lg ${
              item.type === 'assignment' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
            }`}>
              {item.type === 'assignment' ? <FileText className="w-4 h-4" /> : <Book className="w-4 h-4" />}
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate group-hover:text-blue-700">
                {item.title}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {item.type}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}