import { useState, useEffect } from 'react';

export interface RecentItem {
  id: string;
  title: string;
  type: 'course' | 'assignment';
  path: string; // The URL to navigate back to
}

export function useRecentViews() {
  const [recentItems, setRecentItems] = useState<RecentItem[]>([]);
  const STORAGE_KEY = 'collegems_recent_views';
  const MAX_ITEMS = 5;

  // Load history from local storage when the hook initializes
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setRecentItems(JSON.parse(stored));
      } catch (error) {
        console.error("Failed to parse recent views", error);
      }
    }
  }, []);

  // Function to log a new view
  const logView = (newItem: RecentItem) => {
    setRecentItems((prevItems) => {
      // 1. Remove the item if it already exists (so we don't get duplicates)
      const filteredItems = prevItems.filter((item) => item.id !== newItem.id);
      
      // 2. Put the new item at the very top of the list
      const updatedItems = [newItem, ...filteredItems];
      
      // 3. Cut off anything past the 5th item
      const slicedItems = updatedItems.slice(0, MAX_ITEMS);
      
      // 4. Save back to localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify(slicedItems));
      
      return slicedItems;
    });
  };

  const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
    setRecentItems([]);
  };

  return { recentItems, logView, clearHistory };
}