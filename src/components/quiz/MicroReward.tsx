import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Sparkles, Heart, Star, CheckCircle2 } from "lucide-react";

interface MicroRewardProps {
  message: string;
  onComplete: () => void;
}

export function MicroReward({ message, onComplete }: MicroRewardProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 300);
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const icons = [Sparkles, Heart, Star, CheckCircle2];
  const RandomIcon = icons[Math.floor(Math.random() * icons.length)];

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm transition-opacity duration-300",
        isVisible ? "opacity-100" : "opacity-0"
      )}
    >
      <div className="animate-scale-in text-center px-6">
        <div className="mb-4 animate-confetti">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-hero shadow-glow">
            <RandomIcon className="w-10 h-10 text-primary-foreground" />
          </div>
        </div>
        
        <p className="text-xl md:text-2xl font-bold text-foreground max-w-sm">
          {message}
        </p>

        <div className="mt-6 flex justify-center gap-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-primary animate-pulse"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
