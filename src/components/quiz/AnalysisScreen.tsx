import { useEffect, useState, memo } from "react";
import { Sparkles, CheckCircle } from "lucide-react";

interface AnalysisScreenProps {
  onComplete: () => void;
}

const analysisSteps = [
  "Analizando tus respuestas...",
  "Evaluando tu perfil alimenticio...",
  "Calculando tu nivel de urgencia...",
  "Preparando tu resultado personalizado..."
];

export const AnalysisScreen = memo(function AnalysisScreen({ onComplete }: AnalysisScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Scroll to top when analysis starts
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    const stepDuration = 1200;
    const progressInterval = 30;
    const progressIncrement = 100 / ((stepDuration * analysisSteps.length) / progressInterval);
    
    const progressTimer = setInterval(() => {
      setProgress(prev => {
        const next = prev + progressIncrement;
        return next >= 100 ? 100 : next;
      });
    }, progressInterval);

    const stepTimer = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= analysisSteps.length - 1) {
          clearInterval(stepTimer);
          clearInterval(progressTimer);
          setTimeout(onComplete, 600);
          return prev;
        }
        return prev + 1;
      });
    }, stepDuration);

    return () => {
      clearInterval(stepTimer);
      clearInterval(progressTimer);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-gradient-soft flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        {/* Logo */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-hero shadow-glow mb-8 animate-pulse">
          <Sparkles className="w-10 h-10 text-primary-foreground" />
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-muted rounded-full mb-8 overflow-hidden">
          <div 
            className="h-full bg-gradient-hero transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Steps */}
        <div className="space-y-4 mb-8">
          {analysisSteps.map((step, index) => (
            <div 
              key={index}
              className={`flex items-center gap-3 transition-all duration-500 ${
                index <= currentStep ? "opacity-100" : "opacity-30"
              }`}
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                index < currentStep 
                  ? "bg-primary" 
                  : index === currentStep 
                    ? "bg-primary animate-pulse" 
                    : "bg-muted"
              }`}>
                {index < currentStep ? (
                  <CheckCircle className="w-4 h-4 text-primary-foreground" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-primary-foreground/50" />
                )}
              </div>
              <span className={`text-sm font-medium ${
                index <= currentStep ? "text-foreground" : "text-muted-foreground"
              }`}>
                {step}
              </span>
            </div>
          ))}
        </div>

        <p className="text-muted-foreground text-sm">
          Por favor espera mientras preparamos tu resultado...
        </p>
      </div>
    </div>
  );
});
