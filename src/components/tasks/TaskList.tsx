import { AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { TaskItem } from './TaskItem';
import { isToday, isFuture, parseISO } from 'date-fns';

export function TaskList() {
  const tasks = useStore((s) => s.tasks);
  const taskFilter = useStore((s) => s.taskFilter);
  const setTaskFilter = useStore((s) => s.setTaskFilter);
  const searchQuery = useStore((s) => s.searchQuery);

  const filters = ['all', 'today', 'upcoming', 'completed'] as const;

  const filtered = tasks
    .filter((t) => !t.archived)
    .filter((t) => {
      if (searchQuery) return t.title.toLowerCase().includes(searchQuery.toLowerCase());
      return true;
    })
    .filter((t) => {
      switch (taskFilter) {
        case 'today': return t.dueDate && isToday(parseISO(t.dueDate)) && !t.completed;
        case 'upcoming': return t.dueDate && isFuture(parseISO(t.dueDate)) && !t.completed;
        case 'completed': return t.completed;
        default: return true;
      }
    });

  const active = filtered.filter((t) => !t.completed);
  const completed = filtered.filter((t) => t.completed);

  return (
    <div>
      <div className="flex gap-1 mb-4 p-1 bg-surface rounded-lg w-fit">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setTaskFilter(f)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors capitalize ${
              taskFilter === f ? 'bg-card text-foreground shadow-ring' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-0.5">
        <AnimatePresence mode="popLayout">
          {active.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </AnimatePresence>
      </div>

      {completed.length > 0 && taskFilter !== 'completed' && (
        <div className="mt-6">
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-3 mb-2">
            Completed ({completed.length})
          </h3>
          <div className="space-y-0.5 opacity-60">
            <AnimatePresence mode="popLayout">
              {completed.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {filtered.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-12">No tasks yet. Start capturing above.</p>
      )}
    </div>
  );
}
