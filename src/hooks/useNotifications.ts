import { useEffect, useRef } from 'react';
import { useStore, Task } from '@/store/useStore';

export function useNotifications() {
  const tasks = useStore((s) => s.tasks);
  const timersRef = useRef<Map<string, NodeJS.Timeout>>(new Map());

  useEffect(() => {
    if (!('Notification' in window)) return;
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    // Clear old timers
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current.clear();

    if (Notification.permission !== 'granted') return;

    tasks
      .filter((t): t is Task & { reminderTime: string } => !t.completed && !t.archived && !!t.reminderTime)
      .forEach((task) => {
        const delay = new Date(task.reminderTime).getTime() - Date.now();
        if (delay > 0) {
          const timer = setTimeout(() => {
            new Notification('MindKeep Reminder', {
              body: task.title,
              icon: '/favicon.ico',
            });
          }, delay);
          timersRef.current.set(task.id, timer);
        }
      });

    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
    };
  }, [tasks]);
}
