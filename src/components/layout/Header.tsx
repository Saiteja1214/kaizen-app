import { Moon, Sun, Search, LogOut } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';

export function Header() {
  const { dark, toggle } = useTheme();
  const searchQuery = useStore((s) => s.searchQuery);
  const setSearchQuery = useStore((s) => s.setSearchQuery);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth');
  };

  return (
    <header className="flex items-center gap-3 px-4 md:px-6 py-3 border-b border-border/50">
      <div className="md:hidden w-10" /> {/* spacer for hamburger */}
      <div className="flex-1 relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search tasks and ideas..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-surface rounded-lg py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:shadow-active transition-shadow duration-200"
        />
      </div>
      <button
        onClick={toggle}
        className="p-2 rounded-lg hover:bg-surface-hover transition-colors text-muted-foreground hover:text-foreground"
        aria-label="Toggle theme"
      >
        {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>
      <button
        onClick={handleLogout}
        className="p-2 rounded-lg hover:bg-destructive/10 hover:text-destructive flex items-center justify-center transition-colors text-muted-foreground md:ml-2"
        aria-label="Log out"
      >
        <LogOut className="w-4 h-4" />
      </button>
    </header>
  );
}
