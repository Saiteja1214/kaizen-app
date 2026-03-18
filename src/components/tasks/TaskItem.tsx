import { motion } from 'framer-motion';
import { Check, Archive, Clock } from 'lucide-react';
import { Task, useStore } from '@/store/useStore';
import { format } from 'date-fns';

export function TaskItem({ task }: { task: Task }) {
  const toggleTask = useStore((s) => s.toggleTask);
  const archiveTask = useStore((s) => s.archiveTask);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="group flex items-center gap-4 p-3 hover:bg-surface-hover rounded-lg transition-colors"
    >
      <button
        onClick={() => toggleTask(task.id)}
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${
          task.completed
            ? 'bg-primary border-primary'
            : 'border-border group-hover:border-primary'
        }`}
      >
        {task.completed && <Check className="w-3 h-3 text-primary-foreground" />}
      </button>
      <div className="flex-1 min-w-0">
        <h4 className={`text-sm font-medium truncate ${task.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
          {task.title}
        </h4>
        {task.description && (
          <p className="text-xs text-muted-foreground truncate">{task.description}</p>
        )}
        <div className="flex items-center gap-2 mt-0.5">
          {task.dueDate && (
            <span className="text-xs text-muted-foreground tabular-nums">
              {format(new Date(task.dueDate), 'MMM d')}
            </span>
          )}
          {task.reminderTime && (
            <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              {format(new Date(task.reminderTime), 'h:mm a')}
            </span>
          )}
        </div>
      </div>
      <button
        onClick={() => archiveTask(task.id)}
        className="opacity-0 group-hover:opacity-100 p-1.5 rounded-md hover:bg-surface text-muted-foreground hover:text-foreground transition-all"
        title="Archive"
      >
        <Archive className="w-3.5 h-3.5" />
      </button>
    </motion.div>
  );
}
