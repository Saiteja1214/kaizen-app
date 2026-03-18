import { CheckCircle2, Circle, Lightbulb, Target } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { StatCard } from './StatCard';
import { Motivation } from './Motivation';
import { TaskItem } from '../tasks/TaskItem';
import { GoalCard } from '../goals/GoalCard';
import { isToday, parseISO } from 'date-fns';

export function Dashboard() {
  const tasks = useStore((s) => s.tasks);
  const ideas = useStore((s) => s.ideas);
  const goals = useStore((s) => s.goals);
  const setActiveView = useStore((s) => s.setActiveView);
  const setTaskFilter = useStore((s) => s.setTaskFilter);

  const activeTasks = tasks.filter((t) => !t.completed && !t.archived);
  const completedTasks = tasks.filter((t) => t.completed && !t.archived);
  const todayTasks = activeTasks.filter((t) => t.dueDate && isToday(parseISO(t.dueDate)));

  return (
    <div className="space-y-6">
      <Motivation />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          label="Today's Tasks"
          value={todayTasks.length}
          icon={Circle}
          onClick={() => { setActiveView('tasks'); setTaskFilter('today'); }}
        />
        <StatCard
          label="Pending"
          value={activeTasks.length}
          icon={Circle}
          onClick={() => { setActiveView('tasks'); setTaskFilter('all'); }}
        />
        <StatCard
          label="Completed"
          value={completedTasks.length}
          icon={CheckCircle2}
          onClick={() => { setActiveView('tasks'); setTaskFilter('completed'); }}
        />
        <StatCard
          label="Ideas"
          value={ideas.length}
          icon={Lightbulb}
          onClick={() => setActiveView('ideas')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-foreground">Today's Tasks</h2>
            <button
              onClick={() => { setActiveView('tasks'); setTaskFilter('today'); }}
              className="text-xs text-primary hover:underline"
            >
              View all
            </button>
          </div>
          {todayTasks.length > 0 ? (
            <div className="bg-card rounded-xl shadow-ring overflow-hidden">
              {todayTasks.slice(0, 5).map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </div>
          ) : (
            <div className="bg-card rounded-xl shadow-ring p-8 text-center">
              <p className="text-sm text-muted-foreground">No tasks for today</p>
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-foreground">Goals Progress</h2>
            <button
              onClick={() => setActiveView('goals')}
              className="text-xs text-primary hover:underline"
            >
              View all
            </button>
          </div>
          {goals.length > 0 ? (
            <div className="grid gap-3">
              {goals.slice(0, 4).map((goal) => (
                <GoalCard key={goal.id} goal={goal} />
              ))}
            </div>
          ) : (
            <div className="bg-card rounded-xl shadow-ring p-8 text-center">
              <p className="text-sm text-muted-foreground">No goals set yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
