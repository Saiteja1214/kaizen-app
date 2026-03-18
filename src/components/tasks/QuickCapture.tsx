import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useStore } from '@/store/useStore';

export function QuickCapture() {
  const [value, setValue] = useState('');
  const addIdea = useStore((s) => s.addIdea);
  const addTask = useStore((s) => s.addTask);
  const activeView = useStore((s) => s.activeView);

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed) return;

    if (activeView === 'tasks') {
      addTask({ title: trimmed, description: '', dueDate: new Date().toISOString().split('T')[0], reminderTime: '' });
    } else {
      addIdea(trimmed);
    }
    setValue('');
  };

  return (
    <div className="relative group">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={activeView === 'tasks' ? "Add a new task... (Press Enter)" : "Capture an idea... (Press Enter)"}
        className="w-full bg-surface border-none shadow-ring rounded-xl py-4 px-6 pr-24 text-foreground placeholder:text-muted-foreground text-base focus:outline-none focus:shadow-active transition-shadow duration-200"
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
      />
      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
        <div className="hidden sm:flex gap-1 mr-1">
          <kbd className="px-1.5 py-0.5 bg-background border border-border rounded text-[10px] text-muted-foreground">↵</kbd>
        </div>
        <button
          onClick={handleSubmit}
          className="p-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
