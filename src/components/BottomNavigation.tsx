import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BottomNavigationProps {
  onBack?: () => void;
  onNext?: () => void;
  backLabel?: string;
  nextLabel?: string;
  showBack?: boolean;
  showNext?: boolean;
}

export const BottomNavigation = ({
  onBack,
  onNext,
  backLabel = "Back",
  nextLabel = "Next",
  showBack = true,
  showNext = true,
}: BottomNavigationProps) => {
  return (
    <div className="fixed bottom-0 left-64 right-0 h-16 bg-card border-t border-border z-40 shadow-lg">
      <div className="flex items-center justify-between h-full px-6">
        {showBack ? (
          <Button
            variant="outline"
            onClick={onBack}
            className="gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            {backLabel}
          </Button>
        ) : (
          <div />
        )}

        {showNext && (
          <Button
            onClick={onNext}
            className="gap-2"
          >
            {nextLabel}
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
};
