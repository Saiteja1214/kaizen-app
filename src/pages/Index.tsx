import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { QuickCapture } from '@/components/tasks/QuickCapture';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { IdeaList } from '@/components/ideas/IdeaList';
import { TaskList } from '@/components/tasks/TaskList';
import { AddTaskForm } from '@/components/tasks/AddTaskForm';
import { GoalsList } from '@/components/goals/GoalsList';
import { FutureMessages } from '@/components/messages/FutureMessages';
import { useStore } from '@/store/useStore';
import { useNotifications } from '@/hooks/useNotifications';
import { useFutureMessageChecker } from '@/hooks/useFutureMessageChecker';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

const viewTitles = {
  dashboard: 'Dashboard',
  ideas: 'Ideas',
  tasks: 'Tasks',
  goals: 'Goals',
  messages: 'Future Messages',
};

const Index = () => {
  const activeView = useStore((s) => s.activeView);
  const navigate = useNavigate();
  const [loadingSession, setLoadingSession] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate('/auth');
      } else {
        setLoadingSession(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate('/auth');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  useNotifications();
  useFutureMessageChecker();

  if (loadingSession) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground">Loading...</div>;
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-4 md:p-6 max-w-4xl w-full mx-auto">
          <h2 className="text-xl font-semibold text-foreground mb-5">{viewTitles[activeView]}</h2>

          {(activeView === 'dashboard' || activeView === 'ideas' || activeView === 'tasks') && (
            <div className="mb-6">
              <QuickCapture />
            </div>
          )}

          {activeView === 'dashboard' && <Dashboard />}

          {activeView === 'ideas' && <IdeaList />}

          {activeView === 'tasks' && (
            <div className="space-y-4">
              <AddTaskForm />
              <TaskList />
            </div>
          )}

          {activeView === 'goals' && <GoalsList />}

          {activeView === 'messages' && <FutureMessages />}
        </main>
      </div>
    </div>
  );
};

export default Index;
