import { cn } from "@/lib/utils";
interface ProgressBarProps {
  current: number;
  total: number;
  phase: number;
  phaseName: string;
}
export function ProgressBar({
  current,
  total,
  phase,
  phaseName
}: ProgressBarProps) {
  const progress = current / total * 100;
  const phaseColors = {
    1: "bg-phase-1",
    2: "bg-phase-2",
    3: "bg-phase-3",
    4: "bg-phase-4",
    5: "bg-phase-5"
  };
  return <div className="w-full">
      <div className="relative h-3 bg-muted rounded-full overflow-hidden">
        <div className={cn("absolute inset-y-0 left-0 rounded-full transition-all duration-500 ease-out", phaseColors[phase as keyof typeof phaseColors] || "bg-primary")} style={{
        width: `${progress}%`
      }} />
      </div>
    </div>;
}