import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react';

type LayoutContextType = {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  sidebarWidth: number;
  isDesktop: boolean;
};

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

const SIDEBAR_EXPANDED = 260;
const SIDEBAR_COLLAPSED = 80;
const SIDEBAR_MARGIN = 16;

export function LayoutProvider({ children }: { children: ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const toggleSidebar = useCallback(() => setSidebarCollapsed((c) => !c), []);
  const sidebarWidth =
    (sidebarCollapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED) + SIDEBAR_MARGIN;

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 768px)');
    setIsDesktop(mql.matches);
    const handler = () => setIsDesktop(mql.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  return (
    <LayoutContext.Provider
      value={{ sidebarCollapsed, toggleSidebar, sidebarWidth, isDesktop }}
    >
      {children}
    </LayoutContext.Provider>
  );
}

export function useLayout() {
  const ctx = useContext(LayoutContext);
  if (ctx === undefined) throw new Error('useLayout must be used within LayoutProvider');
  return ctx;
}
