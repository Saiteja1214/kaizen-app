import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { format } from 'date-fns';

export function IdeaList() {
  const ideas = useStore((s) => s.ideas);
  const removeIdea = useStore((s) => s.removeIdea);
  const searchQuery = useStore((s) => s.searchQuery);

  const filtered = ideas.filter((i) =>
    searchQuery ? i.content.toLowerCase().includes(searchQuery.toLowerCase()) : true
  );

  return (
    <div className="space-y-2">
      <AnimatePresence mode="popLayout">
        {filtered.map((idea) => (
          <motion.div
            key={idea.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="group flex items-start gap-3 p-4 bg-card rounded-xl shadow-ring"
          >
            <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">{idea.content}</p>
              <span className="text-xs text-muted-foreground tabular-nums">
                {format(idea.createdAt, 'MMM d, h:mm a')}
              </span>
            </div>
            <button
              onClick={() => removeIdea(idea.id)}
              className="opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-surface-hover text-muted-foreground hover:text-foreground transition-all flex-shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
      {filtered.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-12">No ideas captured yet.</p>
      )}
    </div>
  );
}
