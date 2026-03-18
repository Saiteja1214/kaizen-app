import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const quotes = [
  "Don't forget why you started.",
  "Small progress is still progress.",
  "Complete one task now.",
  "Your future self will thank you.",
  "Focus on what matters most.",
  "Every great idea starts with a single note.",
  "Discipline is choosing between what you want now and what you want most.",
  "The secret of getting ahead is getting started.",
  "You don't have to be great to start, but you have to start to be great.",
  "One step at a time.",
];

export function Motivation() {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * quotes.length));

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % quotes.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 flex items-start gap-3">
      <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.3 }}
          className="text-sm font-medium text-foreground"
        >
          {quotes[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
