import React from 'react';
import { Button } from '../ui/button';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetClose
} from '../ui/sheet';
import { Settings, X, Check, Moon, Sun, Zap } from 'lucide-react';
import { cn } from '../ui/utils';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut } from 'lucide-react';

interface SettingsPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SettingsPanel({ open, onOpenChange }: SettingsPanelProps) {
  const { theme, scheme, layout, setTheme, setScheme, setLayout } = useTheme();
  const { logout } = useAuth();

  const themes = [
    { id: 'default', label: 'Default', color: 'bg-[#5c6ac4]' }, // Indigo-ish
    { id: 'brand', label: 'Brand', color: 'bg-[#0ea5e9]' }, // Sky/Blue
    { id: 'teal', label: 'Teal', color: 'bg-[#14b8a6]' },
    { id: 'rose', label: 'Rose', color: 'bg-[#f43f5e]' },
    { id: 'purple', label: 'Purple', color: 'bg-[#a855f7]' },
    { id: 'amber', label: 'Amber', color: 'bg-[#f59e0b]' },
  ];

  const layouts = [
    { id: 'dense', label: 'Dense', type: 'sidebar-left' },
    { id: 'classic', label: 'Classic', type: 'sidebar-left' },
    { id: 'classy', label: 'Classy', type: 'sidebar-left' },
    { id: 'compact', label: 'Compact', type: 'sidebar-left' },
    { id: 'futuristic', label: 'Futuristic', type: 'sidebar-left' },
    { id: 'centered', label: 'Centered', type: 'top-nav' },
    { id: 'enterprise', label: 'Enterprise', type: 'top-nav' },
    { id: 'material', label: 'Material', type: 'top-nav' },
    { id: 'modern', label: 'Modern', type: 'top-nav' },
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[400px] p-0 border-l border-gray-100 sm:max-w-[400px]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#9333ea] text-white">
          <div className="flex items-center gap-2">
            <Settings className="h-5 w-5 animate-spin-slow" />
            <SheetTitle className="font-semibold text-lg text-white">Settings</SheetTitle>
          </div>
          <SheetDescription className="sr-only">
            Customize your application appearance and preferences.
          </SheetDescription>
          <SheetClose asChild>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 h-8 w-8 rounded-full">
              <X className="h-5 w-5" />
            </Button>
          </SheetClose>
        </div>

        <div className="overflow-y-auto h-[calc(100vh-64px)] px-6 py-6 space-y-8">

          {/* Theme Section */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">THEME</h3>
            <div className="grid grid-cols-3 gap-3">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id as any)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-full border transition-all text-sm font-medium",
                    theme === t.id
                      ? "border-[#9333ea] bg-[#f3e8ff] text-[#9333ea] ring-1 ring-[#9333ea]"
                      : "border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100"
                  )}
                >
                  <span className={cn("h-2.5 w-2.5 rounded-full", t.color)} />
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-gray-100" />

          {/* Scheme Section */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">SCHEME</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setScheme('auto')}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border text-sm font-semibold transition-all",
                  scheme === 'auto'
                    ? "border-[#9333ea] text-[#9333ea] ring-1 ring-[#9333ea]"
                    : "border-transparent bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                <Zap className={cn("h-4 w-4", scheme === 'auto' ? "fill-[#9333ea]" : "fill-gray-500")} />
                Auto
              </button>
              <button
                onClick={() => setScheme('dark')}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border text-sm font-semibold transition-all",
                  scheme === 'dark'
                    ? "border-[#9333ea] text-[#9333ea] ring-1 ring-[#9333ea]"
                    : "border-transparent bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                <Moon className={cn("h-4 w-4", scheme === 'dark' ? "fill-[#9333ea]" : "fill-gray-500")} />
                Dark
              </button>
              <button
                onClick={() => setScheme('light')}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border text-sm font-semibold transition-all",
                  scheme === 'light'
                    ? "border-[#9333ea] text-[#9333ea] ring-1 ring-[#9333ea]"
                    : "border-transparent bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                <Sun className={cn("h-4 w-4", scheme === 'light' ? "fill-[#9333ea]" : "fill-gray-500")} />
                Light
              </button>
            </div>
          </div>

          <div className="h-px bg-gray-100" />

          {/* Layout Section */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">LAYOUT</h3>
            <div className="grid grid-cols-3 gap-x-4 gap-y-6">
              {layouts.map((l) => (
                <div key={l.id} className="group cursor-pointer space-y-2" onClick={() => setLayout(l.id as any)}>
                  <div className={cn(
                    "relative rounded-lg border-2 overflow-hidden aspect-[4/3] bg-gray-50 transition-all",
                    layout === l.id ? "border-[#9333ea] ring-2 ring-[#9333ea]/20" : "border-gray-200 group-hover:border-gray-300"
                  )}>
                    {/* Wireframe Mockup */}
                    <div className="absolute inset-0 p-1 opacity-50 group-hover:opacity-80 transition-opacity">
                      {l.type === 'sidebar-left' ? (
                        <div className="flex h-full w-full gap-1">
                          <div className="w-1/4 h-full bg-gray-300 rounded-l-sm flex flex-col gap-1 p-0.5">
                            <div className="h-1 w-full bg-gray-400 rounded-full" />
                            <div className="h-1 w-3/4 bg-gray-400 rounded-full" />
                            <div className="h-1 w-3/4 bg-gray-400 rounded-full" />
                          </div>
                          <div className="w-3/4 h-full flex flex-col gap-1">
                            <div className="h-1/5 w-full bg-gray-200 rounded-tr-sm flex justify-end p-0.5 gap-0.5">
                              <div className="h-1 w-1 bg-gray-300 rounded-full" />
                              <div className="h-1 w-1 bg-gray-300 rounded-full" />
                            </div>
                            <div className="h-4/5 w-full bg-white rounded-br-sm border border-gray-200" />
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col h-full w-full gap-1">
                          <div className="h-1/5 w-full bg-gray-200 rounded-t-sm flex items-center gap-1 px-1">
                            <div className="h-1 w-1 bg-gray-300 rounded-full" />
                            <div className="h-1 w-8 bg-gray-300 rounded-full" />
                            <div className="ml-auto h-1 w-1 bg-gray-300 rounded-full" />
                          </div>
                          <div className="h-4/5 w-full bg-white rounded-b-sm border border-gray-200" />
                        </div>
                      )}
                      {layout === l.id && (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#9333ea]/10">
                          <Check className="h-6 w-6 text-[#9333ea] drop-shadow-sm" />
                        </div>
                      )}
                    </div>
                  </div>
                  <p className={cn(
                    "text-center text-sm font-medium",
                    layout === l.id ? "text-[#9333ea]" : "text-gray-600"
                  )}>{l.label}</p>
                </div>
              ))}
              <div className="h-px bg-gray-100" />

              {/* Account Section */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">ACCOUNT</h3>
                <Button
                  variant="outline"
                  className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 border-red-100"
                  onClick={() => {
                    onOpenChange(false);
                    logout();
                  }}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </Button>
              </div>
            </div>
          </div>

        </div>
      </SheetContent>
    </Sheet>
  );
}
