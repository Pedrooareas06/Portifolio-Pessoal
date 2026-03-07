import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface TechModalProps {
  isOpen: boolean;
  onClose: () => void;
  tech: {
    name: string;
    description: string;
    category: string;
    icon?: React.ComponentType<{ className?: string }>;
  };
}

export const TechModal = ({ isOpen, onClose, tech }: TechModalProps) => {
  const Icon = tech.icon;
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="p-2 rounded-lg bg-primary/10">
                <Icon className="w-6 h-6 text-primary" />
              </div>
            )}
            <div>
              <DialogTitle className="text-2xl font-bold">{tech.name}</DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {tech.category}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="mt-4">
          <p className="text-foreground leading-relaxed">{tech.description}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
