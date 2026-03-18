import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Send } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { format } from 'date-fns';

export function FutureMessages() {
  const messages = useStore((s) => s.futureMessages);
  const addFutureMessage = useStore((s) => s.addFutureMessage);
  const [content, setContent] = useState('');
  const [revealDate, setRevealDate] = useState('');

  const handleAdd = () => {
    if (!content.trim() || !revealDate) return;
    addFutureMessage(content.trim(), new Date(revealDate).getTime());
    setContent('');
    setRevealDate('');
  };

  return (
    <div>
      <div className="bg-surface rounded-xl p-4 shadow-ring mb-6 space-y-3">
        <textarea
          placeholder="Write a message to your future self..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={3}
          className="w-full bg-background rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:shadow-active transition-shadow resize-none"
        />
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <label className="text-xs text-muted-foreground mb-1 block">Reveal on</label>
            <input
              type="date"
              value={revealDate}
              onChange={(e) => setRevealDate(e.target.value)}
              className="w-full bg-background rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:shadow-active transition-shadow"
            />
          </div>
          <button
            onClick={handleAdd}
            className="p-2.5 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-xl shadow-ring p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                {msg.isRevealed ? (
                  <Unlock className="w-4 h-4 text-primary" />
                ) : (
                  <Lock className="w-4 h-4 text-muted-foreground" />
                )}
                <span className="text-xs text-muted-foreground tabular-nums">
                  {msg.isRevealed ? 'Revealed' : `Reveals ${format(msg.revealDate, 'MMM d, yyyy')}`}
                </span>
              </div>
              {msg.isRevealed ? (
                <p className="text-sm text-foreground">{msg.content}</p>
              ) : (
                <p className="text-sm text-muted-foreground italic">This message is locked until the reveal date.</p>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {messages.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-12">No messages yet. Write one to your future self.</p>
        )}
      </div>
    </div>
  );
}
