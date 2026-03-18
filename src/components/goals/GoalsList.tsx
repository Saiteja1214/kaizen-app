import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { GoalCard } from './GoalCard';

export function GoalsList() {
  const goals = useStore((s) => s.goals);
  const addGoal = useStore((s) => s.addGoal);
  const [title, setTitle] = useState('');

  const handleAdd = () => {
    if (!title.trim()) return;
    addGoal(title.trim());
    setTitle('');
  };

  return (
    <div>
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="New goal..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          className="flex-1 bg-surface rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:shadow-active transition-shadow"
        />
        <button
          onClick={handleAdd}
          className="p-2.5 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {goals.map((goal) => (
          <GoalCard key={goal.id} goal={goal} />
        ))}
      </div>
      {goals.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-12">No goals yet. Set your first goal above.</p>
      )}
    </div>
  );
}
