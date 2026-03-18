import { motion } from 'framer-motion';
import { LayoutDashboard, Lightbulb, CheckSquare, Target, Mail, X, Menu } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useState } from 'react';

const navItems = [
  { key: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard },
  { key: 'ideas' as const, label: 'Ideas', icon: Lightbulb },
  { key: 'tasks' as const, label: 'Tasks', icon: CheckSquare },
  { key: 'goals' as const, label: 'Goals', icon: Target },
  { key: 'messages' as const, label: 'Future Messages', icon: Mail },
];

export function Sidebar() {
  const activeView = useStore((s) => s.activeView);
  const setActiveView = useStore((s) => s.setActiveView);
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = (
    <nav className="flex flex-col gap-1 p-3">
      <div className="px-3 py-4 mb-2">
        <h1 className="text-lg font-bold text-foreground tracking-tight">MindKeep</h1>
        <p className="text-xs text-muted-foreground">Capture everything</p>
      </div>
      {navItems.map((item) => (
        <button
          key={item.key}
          onClick={() => { setActiveView(item.key); setMobileOpen(false); }}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors relative ${
            activeView === item.key
              ? 'text-primary bg-primary/10'
              : 'text-muted-foreground hover:text-foreground hover:bg-surface-hover'
          }`}
        >
          {activeView === item.key && (
            <motion.div
              layoutId="sidebar-active"
              className="absolute inset-0 bg-primary/10 rounded-lg"
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          )}
          <item.icon className="w-4 h-4 relative z-10" />
          <span className="relative z-10">{item.label}</span>
        </button>
      ))}
    </nav>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-card shadow-ring md:hidden"
      >
        <Menu className="w-5 h-5 text-foreground" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={() => setMobileOpen(false)}>
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
          <motion.aside
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="absolute left-0 top-0 bottom-0 w-[260px] bg-card shadow-ring"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setMobileOpen(false)} className="absolute top-4 right-4 p-1 text-muted-foreground">
              <X className="w-4 h-4" />
            </button>
            {nav}
          </motion.aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden md:block w-[240px] min-h-screen bg-card border-r border-border/50 flex-shrink-0">
        {nav}
      </aside>
    </>
  );
}
