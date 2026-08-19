import { X, Lightbulb } from "lucide-react";

interface ContextualHintProps {
  message: string;
  onDismiss: () => void;
}

const ContextualHint = ({ message, onDismiss }: ContextualHintProps) => {
  return (
    <div className="flex items-center gap-3 p-4 mb-6 rounded-xl bg-primary/5 border border-primary/10 animate-fade-in">
      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
        <Lightbulb className="w-4 h-4 text-primary" />
      </div>
      <p className="flex-1 text-sm text-foreground/80">
        {message}
      </p>
      <button 
        onClick={onDismiss}
        className="p-1.5 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-foreground transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default ContextualHint;
