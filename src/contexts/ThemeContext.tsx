import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'default' | 'brand' | 'teal' | 'rose' | 'purple' | 'amber';
type Scheme = 'auto' | 'dark' | 'light';
type Layout = 'dense' | 'classic' | 'classy' | 'compact' | 'futuristic' | 'centered' | 'enterprise' | 'material' | 'modern';

interface ThemeContextType {
  theme: Theme;
  scheme: Scheme;
  layout: Layout;
  setTheme: (theme: Theme) => void;
  setScheme: (scheme: Scheme) => void;
  setLayout: (layout: Layout) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => (localStorage.getItem('app-theme') as Theme) || 'purple');
  const [scheme, setSchemeState] = useState<Scheme>(() => (localStorage.getItem('app-scheme') as Scheme) || 'auto');
  const [layout, setLayoutState] = useState<Layout>(() => (localStorage.getItem('app-layout') as Layout) || 'classy');

  // Apply Color Theme
  useEffect(() => {
    const root = document.documentElement;
    const colors: Record<Theme, string> = {
      default: '92 106 196', // #5c6ac4 (Indigo)
      brand: '14 165 233',   // #0ea5e9 (Sky)
      teal: '20 184 166',    // #14b8a6
      rose: '244 63 94',     // #f43f5e
      purple: '168 85 247',  // #a855f7
      amber: '245 158 11',   // #f59e0b
    };
    
    // We update a CSS variable that Tailwind can use if configured, 
    // OR we can manually inject a style tag to override primary classes if we weren't using Tailwind v4 variable support directly yet.
    // Since we can't easily change tailwind config, we'll use a style tag to override generic utility classes if possible,
    // OR just rely on components checking the context. 
    // For now, let's persist it and assume components might use it or we set a global CSS var.
    
    root.style.setProperty('--primary-brand', colors[theme]);
    localStorage.setItem('app-theme', theme);
  }, [theme]);

  // Apply Color Scheme (Dark/Light)
  useEffect(() => {
    const root = document.documentElement;
    const isDark = scheme === 'dark' || (scheme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('app-scheme', scheme);
  }, [scheme]);

  // Apply Layout
  useEffect(() => {
    localStorage.setItem('app-layout', layout);
  }, [layout]);

  const setTheme = (t: Theme) => setThemeState(t);
  const setScheme = (s: Scheme) => setSchemeState(s);
  const setLayout = (l: Layout) => setLayoutState(l);

  return (
    <ThemeContext.Provider value={{ theme, scheme, layout, setTheme, setScheme, setLayout }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
