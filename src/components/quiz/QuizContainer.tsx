import { useState, useCallback, useEffect, memo } from "react";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "./ProgressBar";
import { QuestionCard } from "./QuestionCard";
import { MicroReward } from "./MicroReward";
import { WelcomeScreen } from "./WelcomeScreen";
import { ResultScreen } from "./ResultScreen";
import { AnalysisScreen } from "./AnalysisScreen";
import { quizQuestions, calculateResult, type ResultProfile } from "@/data/quizQuestions";
import { ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type QuizState = "welcome" | "quiz" | "analyzing" | "result";

const QuizHeader = memo(function QuizHeader({ 
  currentIndex, 
  totalQuestions, 
  phase, 
  phaseName 
}: { 
  currentIndex: number; 
  totalQuestions: number; 
  phase: number; 
  phaseName: string;
}) {
  return (
    <header className="p-4 md:p-6 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">ViveSinPicos</span>
          </div>
          
          <span className="text-sm font-medium text-muted-foreground">
            {currentIndex + 1} de {totalQuestions}
          </span>
        </div>

        <ProgressBar
          current={currentIndex + 1}
          total={totalQuestions}
          phase={phase}
          phaseName={phaseName}
        />
      </div>
    </header>
  );
});

export function QuizContainer() {
  const [state, setState] = useState<QuizState>("welcome");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string[]>>({});
  const [showReward, setShowReward] = useState(false);
  const [pendingReward, setPendingReward] = useState<string | null>(null);
  const [result, setResult] = useState<{ profile: ResultProfile; score: number; maxScore: number } | null>(null);
  const [shouldAutoAdvance, setShouldAutoAdvance] = useState(false);

  const currentQuestion = quizQuestions[currentIndex];
  const totalQuestions = quizQuestions.length;
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const isMultiSelect = currentQuestion?.multiSelect ?? false;
  const selectedOptions = answers[currentQuestion?.id] || [];
  const canGoNext = selectedOptions.length > 0;

  // Scroll to top when changing questions.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentIndex]);

  const handleStart = useCallback(() => {
    setState("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleSelectOption = useCallback((optionId: string) => {
    const question = quizQuestions[currentIndex];
    const isMulti = question.multiSelect ?? false;

    setAnswers((prev) => {
      const currentSelections = prev[question.id] || [];
      
      if (isMulti) {
        if (currentSelections.includes(optionId)) {
          return {
            ...prev,
            [question.id]: currentSelections.filter((id) => id !== optionId),
          };
        } else {
          return {
            ...prev,
            [question.id]: [...currentSelections, optionId],
          };
        }
      } else {
        setShouldAutoAdvance(true);
        return {
          ...prev,
          [question.id]: [optionId],
        };
      }
    });
  }, [currentIndex]);

  const proceedToNext = useCallback(() => {
    if (isLastQuestion) {
      const formattedAnswers: Record<number, string | string[]> = {};
      Object.entries(answers).forEach(([key, value]) => {
        formattedAnswers[Number(key)] = value.length === 1 ? value[0] : value;
      });
      
      const calculatedResult = calculateResult(formattedAnswers);
      setResult(calculatedResult);
      setState("analyzing");
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [isLastQuestion, answers]);

  const handleNext = useCallback(() => {
    if (!canGoNext) return;

    if (currentQuestion.microReward) {
      setPendingReward(currentQuestion.microReward);
      setShowReward(true);
      return;
    }

    proceedToNext();
  }, [canGoNext, currentQuestion, proceedToNext]);

  // Auto-advance for single-select questions
  useEffect(() => {
    if (shouldAutoAdvance && !isMultiSelect && selectedOptions.length > 0) {
      const timer = setTimeout(() => {
        handleNext();
        setShouldAutoAdvance(false);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [shouldAutoAdvance, isMultiSelect, selectedOptions, handleNext]);

  const handleRewardComplete = useCallback(() => {
    setShowReward(false);
    setPendingReward(null);
    proceedToNext();
  }, [proceedToNext]);

  const handleAnalysisComplete = useCallback(() => {
    setState("result");
  }, []);

  if (state === "welcome") {
    return <WelcomeScreen onStart={handleStart} />;
  }

  if (state === "analyzing") {
    return <AnalysisScreen onComplete={handleAnalysisComplete} />;
  }

  if (state === "result" && result) {
    return <ResultScreen profile={result.profile} score={result.score} maxScore={result.maxScore} />;
  }

  return (
    <>
      {showReward && pendingReward && (
        <MicroReward message={pendingReward} onComplete={handleRewardComplete} />
      )}

      <div className="min-h-screen bg-gradient-soft flex flex-col">
        <QuizHeader
          currentIndex={currentIndex}
          totalQuestions={totalQuestions}
          phase={currentQuestion.phase}
          phaseName={currentQuestion.phaseName}
        />

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 pt-4 pb-28">
          <div className="w-full max-w-2xl">
            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              selectedOptions={selectedOptions}
              onSelect={handleSelectOption}
            />

            {/* Centered Next Button - Only for multi-select */}
            {isMultiSelect && canGoNext && (
              <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur-sm border-t border-border z-50 flex justify-center animate-slide-up">
                <Button
                  onClick={handleNext}
                  className="w-full max-w-md px-8 py-6 rounded-xl bg-gradient-hero hover:opacity-90 shadow-soft text-base"
                >
                  {isLastQuestion ? "Ver mi resultado" : "Siguiente"}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
