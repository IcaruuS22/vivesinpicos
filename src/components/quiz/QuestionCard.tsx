import { cn } from "@/lib/utils";
import type { QuizQuestion } from "@/data/quizQuestions";
import { Check, icons, Newspaper } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import newsDiabetesImage from "@/assets/news-diabetes-mexico.webp";

interface QuestionCardProps {
  question: QuizQuestion;
  selectedOptions: string[];
  onSelect: (optionId: string) => void;
}

// Helper to get icon component from name
const getIcon = (iconName?: string): LucideIcon | null => {
  if (!iconName) return null;
  return (icons as Record<string, LucideIcon>)[iconName] || null;
};

// News format component
const NewsCard = ({ question }: { question: QuizQuestion }) => (
  <div className="mb-8 animate-fade-in">
    {/* Title / Intro Text - Moved outside card */}
    {question.newsTitle && (
      <div className="mb-4 text-center">
        <h3 className="font-sans text-xl md:text-2xl font-bold text-foreground leading-tight mb-2">
          {question.newsTitle}
        </h3>
        {question.newsSubtitle && (
          <p className="text-sm text-muted-foreground font-medium">
            {question.newsSubtitle}
          </p>
        )}
      </div>
    )}

    <div className="bg-transparent rounded-xl overflow-hidden">
      {/* News Header - Removed per request */}
      
      {/* News Image - Full visibility */}
      <div className="w-full">
        <img
          src={newsDiabetesImage}
          alt="Noticia sobre diabetes en México"
          className="w-full h-auto block rounded-xl"
        />
      </div>

      {/* News Content */}
      {question.newsContent && (
        <div className="p-5 pt-3">
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            {question.newsContent}
          </p>
        </div>
      )}
    </div>
  </div>
);

export function QuestionCard({
  question,
  selectedOptions,
  onSelect
}: QuestionCardProps) {
  const isCardFormat = question.format === "cards";
  const isNewsFormat = question.format === "news";
  const isMultiSelect = question.multiSelect;

  return (
    <div className="animate-slide-up">
      {/* Render news card if format is news */}
      {isNewsFormat && <NewsCard question={question} />}

      <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4 leading-relaxed font-sans">
        {question.question}
      </h2>

      {question.subtitle && (
        <p className="text-sm text-muted-foreground mb-6">
          {question.subtitle}
        </p>
      )}

      {isMultiSelect && (
        <p className="text-sm text-muted-foreground mb-4 flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs font-medium">
            ✓
          </span>
          Puedes seleccionar varias opciones
        </p>
      )}

      {isCardFormat || isNewsFormat ? (
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {question.options.map((option, index) => {
            const isSelected = selectedOptions.includes(option.id);
            const delay = index * 50;
            const IconComponent = getIcon(option.icon);
            return (
              <button
                key={option.id}
                onClick={() => onSelect(option.id)}
                style={{ animationDelay: `${delay}ms` }}
                className={cn(
                  "p-4 md:p-5 rounded-xl text-center transition-all duration-300 animate-fade-in",
                  "border-2 hover:shadow-soft hover:scale-[1.02]",
                  "flex flex-col items-center gap-3",
                  isSelected
                    ? "border-primary bg-accent shadow-soft"
                    : "border-border bg-card hover:border-primary/50"
                )}
              >
                {/* Icon */}
                {IconComponent && (
                  <div
                    className={cn(
                      "w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300",
                      isSelected ? "bg-primary/20" : "bg-muted"
                    )}
                  >
                    <IconComponent
                      className={cn(
                        "w-7 h-7 transition-colors duration-300",
                        isSelected ? "text-primary" : "text-muted-foreground"
                      )}
                    />
                  </div>
                )}

                <span
                  className={cn(
                    "text-sm md:text-base font-medium transition-colors duration-300 leading-tight",
                    isSelected ? "text-accent-foreground" : "text-foreground"
                  )}
                >
                  {option.text}
                </span>

                {/* Selection indicator */}
                <div
                  className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                    isSelected
                      ? "border-primary bg-primary"
                      : "border-muted-foreground/30"
                  )}
                >
                  {isSelected && <Check className="w-4 h-4 text-primary-foreground" />}
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedOptions.includes(option.id);
            const delay = index * 50;
            const IconComponent = getIcon(option.icon);
            return (
              <button
                key={option.id}
                onClick={() => onSelect(option.id)}
                style={{ animationDelay: `${delay}ms` }}
                className={cn(
                  "w-full p-4 md:p-5 rounded-xl text-left transition-all duration-300 animate-fade-in",
                  "border-2 hover:shadow-soft hover:scale-[1.02]",
                  "flex items-center gap-4",
                  isSelected
                    ? "border-primary bg-accent shadow-soft"
                    : "border-border bg-card hover:border-primary/50"
                )}
              >
                {/* Icon for list format */}
                {IconComponent && (
                  <div
                    className={cn(
                      "flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300",
                      isSelected ? "bg-primary/20" : "bg-muted"
                    )}
                  >
                    <IconComponent
                      className={cn(
                        "w-5 h-5 transition-colors duration-300",
                        isSelected ? "text-primary" : "text-muted-foreground"
                      )}
                    />
                  </div>
                )}

                <span
                  className={cn(
                    "flex-1 text-base md:text-lg font-medium transition-colors duration-300",
                    isSelected ? "text-accent-foreground" : "text-foreground"
                  )}
                >
                  {option.text}
                </span>

                <div
                  className={cn(
                    "flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                    isSelected
                      ? "border-primary bg-primary"
                      : "border-muted-foreground/30"
                  )}
                >
                  {isSelected && <Check className="w-4 h-4 text-primary-foreground" />}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}