import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Idea {
  id: string;
  content: string;
  createdAt: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  reminderTime: string;
  completed: boolean;
  archived: boolean;
  createdAt: number;
  completedAt?: number;
  order: number;
}

export interface Goal {
  id: string;
  title: string;
  progress: number;
  createdAt: number;
}

export interface FutureMessage {
  id: string;
  content: string;
  revealDate: number;
  isRevealed: boolean;
  createdAt: number;
}

interface AppState {
  ideas: Idea[];
  tasks: Task[];
  goals: Goal[];
  futureMessages: FutureMessage[];
  searchQuery: string;
  taskFilter: 'today' | 'upcoming' | 'completed' | 'all';
  activeView: 'dashboard' | 'ideas' | 'tasks' | 'goals' | 'messages';
  
  addIdea: (content: string) => void;
  removeIdea: (id: string) => void;
  
  addTask: (task: Omit<Task, 'id' | 'completed' | 'archived' | 'createdAt' | 'order'>) => void;
  toggleTask: (id: string) => void;
  archiveTask: (id: string) => void;
  reorderTasks: (tasks: Task[]) => void;
  
  addGoal: (title: string) => void;
  updateGoalProgress: (id: string, progress: number) => void;
  removeGoal: (id: string) => void;
  
  addFutureMessage: (content: string, revealDate: number) => void;
  revealMessage: (id: string) => void;
  
  setSearchQuery: (q: string) => void;
  setTaskFilter: (f: AppState['taskFilter']) => void;
  setActiveView: (v: AppState['activeView']) => void;
}

const uid = () => crypto.randomUUID();

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      ideas: [],
      tasks: [],
      goals: [],
      futureMessages: [],
      searchQuery: '',
      taskFilter: 'all',
      activeView: 'dashboard',

      addIdea: (content) =>
        set((s) => ({
          ideas: [{ id: uid(), content, createdAt: Date.now() }, ...s.ideas],
        })),
      removeIdea: (id) =>
        set((s) => ({ ideas: s.ideas.filter((i) => i.id !== id) })),

      addTask: (task) =>
        set((s) => ({
          tasks: [
            {
              ...task,
              id: uid(),
              completed: false,
              archived: false,
              createdAt: Date.now(),
              order: s.tasks.length,
            },
            ...s.tasks,
          ],
        })),
      toggleTask: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id
              ? { ...t, completed: !t.completed, completedAt: !t.completed ? Date.now() : undefined }
              : t
          ),
        })),
      archiveTask: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, archived: true } : t)),
        })),
      reorderTasks: (tasks) => set({ tasks }),

      addGoal: (title) =>
        set((s) => ({
          goals: [{ id: uid(), title, progress: 0, createdAt: Date.now() }, ...s.goals],
        })),
      updateGoalProgress: (id, progress) =>
        set((s) => ({
          goals: s.goals.map((g) => (g.id === id ? { ...g, progress: Math.min(100, Math.max(0, progress)) } : g)),
        })),
      removeGoal: (id) =>
        set((s) => ({ goals: s.goals.filter((g) => g.id !== id) })),

      addFutureMessage: (content, revealDate) =>
        set((s) => ({
          futureMessages: [
            { id: uid(), content, revealDate, isRevealed: false, createdAt: Date.now() },
            ...s.futureMessages,
          ],
        })),
      revealMessage: (id) =>
        set((s) => ({
          futureMessages: s.futureMessages.map((m) =>
            m.id === id ? { ...m, isRevealed: true } : m
          ),
        })),

      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setTaskFilter: (taskFilter) => set({ taskFilter }),
      setActiveView: (activeView) => set({ activeView }),
    }),
    { name: 'mindkeep-storage' }
  )
);
