import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { PDFTool } from '@/lib/pdfTools';

interface ToolCardProps {
  tool: PDFTool;
  index?: number;
}

export const ToolCard = ({ tool, index = 0 }: ToolCardProps) => {
  const IconComponent = Icons[tool.icon as keyof typeof Icons] as React.FC<{ className?: string }>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link
        to={`/tool/${tool.id}`}
        className="group block p-6 bg-card rounded-2xl border border-border shadow-soft hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
      >
        <div
          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}
        >
          {IconComponent && <IconComponent className="w-7 h-7 text-white" />}
        </div>
        <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
          {tool.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {tool.description}
        </p>
      </Link>
    </motion.div>
  );
};
