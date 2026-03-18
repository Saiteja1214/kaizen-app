import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  onClick?: () => void;
}

export function StatCard({ label, value, icon: Icon, onClick }: StatCardProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-card rounded-xl shadow-ring p-4 text-left w-full transition-colors hover:bg-surface-hover"
    >
      <div className="flex items-center justify-between mb-2">
        <Icon className="w-4 h-4 text-muted-foreground" />
        <span className="text-2xl font-semibold text-foreground tabular-nums">{value}</span>
      </div>
      <p className="text-xs text-muted-foreground font-medium">{label}</p>
    </motion.button>
  );
}
