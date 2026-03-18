import { useEffect } from 'react';
import { useStore } from '@/store/useStore';

export function useFutureMessageChecker() {
  const messages = useStore((s) => s.futureMessages);
  const revealMessage = useStore((s) => s.revealMessage);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      messages.forEach((m) => {
        if (!m.isRevealed && m.revealDate <= now) {
          revealMessage(m.id);
        }
      });
    }, 10000);
    return () => clearInterval(interval);
  }, [messages, revealMessage]);
}
