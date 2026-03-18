import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useStore } from '@/store/useStore';

export function AddTaskForm() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [reminderTime, setReminderTime] = useState('');
  const addTask = useStore((s) => s.addTask);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ title: title.trim(), description, dueDate, reminderTime });
    setTitle('');
    setDescription('');
    setReminderTime('');
    setOpen(false);
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-surface-hover rounded-lg transition-colors w-full"
      >
        <Plus className="w-4 h-4" />
        Add detailed task
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface rounded-xl p-4 shadow-ring animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-foreground">New Task</h3>
        <button type="button" onClick={() => setOpen(false)} className="p-1 text-muted-foreground hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="space-y-3">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-background rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:shadow-active transition-shadow"
          autoFocus
        />
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className="w-full bg-background rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:shadow-active transition-shadow resize-none"
        />
        <div className="flex gap-3">
          <div className="flex-1">
            <label className="text-xs text-muted-foreground mb-1 block">Due date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full bg-background rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:shadow-active transition-shadow"
            />
          </div>
          <div className="flex-1">
            <label className="text-xs text-muted-foreground mb-1 block">Reminder</label>
            <input
              type="datetime-local"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="w-full bg-background rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:shadow-active transition-shadow"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Add Task
        </button>
      </div>
    </form>
  );
}
