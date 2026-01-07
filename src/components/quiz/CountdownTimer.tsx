import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

interface CountdownTimerProps {
  initialMinutes?: number;
}

export function CountdownTimer({ initialMinutes = 30 }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(() => {
    // Check if there's a saved end time in sessionStorage
    const savedEndTime = sessionStorage.getItem("promoEndTime");
    if (savedEndTime) {
      const remaining = Math.max(0, Math.floor((parseInt(savedEndTime) - Date.now()) / 1000));
      return remaining;
    }
    // Set new end time
    const endTime = Date.now() + initialMinutes * 60 * 1000;
    sessionStorage.setItem("promoEndTime", endTime.toString());
    return initialMinutes * 60;
  });

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground rounded-full font-semibold text-sm animate-pulse-soft">
      <Clock className="w-4 h-4" />
      <span>
        ¡Oferta expira en {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}!
      </span>
    </div>
  );
}
