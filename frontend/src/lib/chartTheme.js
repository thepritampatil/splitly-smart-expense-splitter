import { useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';

const LIGHT = {
  grid: '#E5E7EB',
  tick: '#94A3B8',
  primary: '#7C5CFF',
  surface: '#FFFFFF',
  border: '#E5E7EB',
  colors: ['#7C5CFF', '#14B8A6', '#F59E0B', '#EF4444', '#9B7BFF', '#22C55E', '#64748B'],
};

const DARK = {
  grid: '#334155',
  tick: '#94A3B8',
  primary: '#9B7BFF',
  surface: '#1E293B',
  border: '#334155',
  colors: ['#9B7BFF', '#2DD4BF', '#FBBF24', '#F87171', '#C4B5FD', '#4ADE80', '#94A3B8'],
};

export function getChartTheme(resolvedTheme) {
  return resolvedTheme === 'dark' ? DARK : LIGHT;
}

export function useChartTheme() {
  const { resolvedTheme } = useTheme();
  return useMemo(() => getChartTheme(resolvedTheme), [resolvedTheme]);
}
