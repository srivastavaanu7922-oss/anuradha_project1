import { useState, useEffect } from 'react';

const DESKTOP_SIDEBAR_WIDTH = 260;
const DESKTOP_MARGIN = 16;

export function useSidebarWidth() {
  const [width, setWidth] = useState(DESKTOP_SIDEBAR_WIDTH + DESKTOP_MARGIN);

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 768px)');
    if (!mql.matches) {
      setWidth(0);
      return;
    }
    const sidebar = document.querySelector('aside');
    if (!sidebar) {
      setWidth(DESKTOP_SIDEBAR_WIDTH + DESKTOP_MARGIN);
      return;
    }
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setWidth(entry.contentRect.width + DESKTOP_MARGIN);
      }
    });
    observer.observe(sidebar);
    return () => observer.disconnect();
  }, []);

  return width;
}
