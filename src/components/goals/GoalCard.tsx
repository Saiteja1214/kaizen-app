import { motion } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Goal, useStore } from '@/store/useStore';

export function GoalCard({ goal }: { goal: Goal }) {
  const updateGoalProgress = useStore((s) => s.updateGoalProgress);
  const removeGoal = useStore((s) => s.removeGoal);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-xl shadow-ring p-4 group"
    >
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-medium text-foreground truncate">{goal.title}</h4>
        <button
          onClick={() => removeGoal(goal.id)}
          className="opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-surface-hover text-muted-foreground hover:text-destructive transition-all"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="w-full h-2 bg-surface rounded-full overflow-hidden mb-3">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${goal.progress}%` }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground tabular-nums font-medium">{goal.progress}%</span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => updateGoalProgress(goal.id, goal.progress - 10)}
            className="p-1 rounded-md hover:bg-surface-hover text-muted-foreground hover:text-foreground transition-colors"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => updateGoalProgress(goal.id, goal.progress + 10)}
            className="p-1 rounded-md hover:bg-surface-hover text-muted-foreground hover:text-foreground transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
