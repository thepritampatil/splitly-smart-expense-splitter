import { useCallback, useEffect, useState } from 'react';
import { useMediaQuery } from './useMediaQuery';
import { SIDEBAR_COLLAPSED_KEY } from '../config/navConfig';

function readStored() {
  try {
    const v = localStorage.getItem(SIDEBAR_COLLAPSED_KEY);
    if (v === 'true' || v === 'false') return v === 'true';
  } catch {
    /* ignore */
  }
  return null;
}

/**
 * Collapsible sidebar on tablet/desktop (md+). Persists user preference.
 * Defaults to collapsed on tablet (md–lg) and expanded on desktop (lg+) when no preference saved.
 */
export function useSidebarCollapsed() {
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const [collapsed, setCollapsedState] = useState(() => {
    const stored = readStored();
    if (stored !== null) return stored;
    return false;
  });

  useEffect(() => {
    const stored = readStored();
    if (stored !== null) return;
    if (isTablet) setCollapsedState(true);
    else if (isDesktop) setCollapsedState(false);
  }, [isTablet, isDesktop]);

  const setCollapsed = useCallback((value) => {
    setCollapsedState(value);
    try {
      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(value));
    } catch {
      /* ignore */
    }
  }, []);

  const toggleCollapsed = useCallback(() => {
    setCollapsed(!collapsed);
  }, [collapsed, setCollapsed]);

  return { collapsed, setCollapsed, toggleCollapsed };
}
