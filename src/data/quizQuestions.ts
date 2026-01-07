export interface QuizOption {
  id: string;
  text: string;
  weight: number;
  icon?: string; // Lucide icon name
}

export interface QuizQuestion {
  id: number;
  phase: number;
  phaseName: string;
  question: string;
  subtitle?: string; // Optional subtitle below the question
  options: QuizOption[];
  microReward?: string;
  format?: "list" | "cards" | "news"; // Display format
  multiSelect?: boolean; // If true, show "Siguiente" button; if false, auto-advance
  // News format specific fields
  newsTitle?: string;
  newsSubtitle?: string;
  newsContent?: string;
  newsImage?: string;
  newsSource?: string;
  newsDate?: string;
}

export const quizQuestions: QuizQuestion[] = [
  // FASE 1 - IDENTIFICACIÓN (Preguntas 1-3)
  {
    id: 1,
    phase: 1,
    phaseName: "Identificación",
    question: "¿Has sentido alguno de estos síntomas últimamente?",
    subtitle: "Selecciona la opción que más se parece a lo que sientes",
    format: "cards",
    multiSelect: true,
    options: [
      { id: "1a", text: "Cansancio constante, incluso después de comer", weight: 4, icon: "BatteryLow" },
      { id: "1b", text: "Sed excesiva o boca seca durante el día", weight: 3, icon: "Droplets" },
      { id: "1c", text: "Hambre frecuente o antojos de dulce", weight: 3, icon: "Cookie" },
      { id: "1d", text: "Visión borrosa o mareos ocasionales", weight: 4, icon: "Eye" },
    ],
  },
  {
    id: 2,
    phase: 1,
    phaseName: "Identificación",
    question: "¿Cómo te sientes cuando llega la hora de comer?",
    format: "list",
    options: [
      { id: "2a", text: "Tranquilo/a, ya sé qué comer", weight: 1, icon: "Smile" },
      { id: "2b", text: "Con dudas o incertidumbre", weight: 2, icon: "CircleHelp" },
      { id: "2c", text: "Con miedo de que mi glucosa suba", weight: 4, icon: "TrendingUp" },
      { id: "2d", text: "Frustrado/a porque no disfruto la comida", weight: 3, icon: "Frown" },
    ],
  },
  {
    id: 3,
    phase: 1,
    phaseName: "Identificación",
    question: "¿Qué es lo que más te preocupa de tu alimentación hoy?",
    format: "cards",
    multiSelect: true,
    options: [
      { id: "3a", text: "Que mi glucosa se dispare inesperadamente", weight: 4, icon: "Activity" },
      { id: "3b", text: "No saber cómo combinar los alimentos correctamente", weight: 3, icon: "Shuffle" },
      { id: "3c", text: "Comer siempre lo mismo por miedo", weight: 2, icon: "Repeat" },
      { id: "3d", text: "No tener ideas fáciles y rápidas para el día a día", weight: 2, icon: "Lightbulb" },
    ],
  },

  // FASE 2 - CONCIENCIA DEL PROBLEMA (Pregunta 4)
  {
    id: 4,
    phase: 2,
    phaseName: "Conciencia",
    question: "¿Qué tan difícil es para ti organizar tus comidas diarias?",
    format: "list",
    options: [
      { id: "4a", text: "Muy difícil, me quita mucho tiempo", weight: 4, icon: "Clock" },
      { id: "4b", text: "Un poco difícil, me falta inspiración", weight: 3, icon: "CloudRain" },
      { id: "4c", text: "Fácil, pero es muy aburrido", weight: 2, icon: "Meh" },
      { id: "4d", text: "No organizo nada y como lo que encuentro", weight: 4, icon: "Shuffle" },
    ],
  },

  // FASE 3 - DESEO DE SOLUCIÓN (Preguntas 5-6)
  {
    id: 5,
    phase: 3,
    phaseName: "Solución",
    question: "¿Te gustaría saber exactamente qué comer en cada momento del día para estar seguro/a?",
    format: "list",
    options: [
      { id: "5a", text: "Sí, lo necesito con urgência", weight: 4, icon: "ThumbsUp" },
      { id: "5b", text: "Me ayudaría mucho a estar tranquilo/a", weight: 3, icon: "Heart" },
      { id: "5c", text: "Tal vez, si no es muy complicado", weight: 2, icon: "CircleHelp" },
      { id: "5d", text: "No es mi prioridad ahora", weight: 1, icon: "X" },
    ],
  },
  {
    id: 6,
    phase: 3,
    phaseName: "Solución",
    question: "¿Qué facilitaría más tu rutina diaria con la diabetes?",
    format: "cards",
    multiSelect: true,
    options: [
      { id: "6a", text: "Recetas deliciosas y listas para preparar", weight: 3, icon: "ChefHat" },
      { id: "6b", text: "Menús semanales completamente organizados", weight: 3, icon: "CalendarDays" },
      { id: "6c", text: "Una lista clara de alimentos que son 100% seguros", weight: 4, icon: "ShieldCheck" },
      { id: "6d", text: "¡Todo lo anterior!", weight: 4, icon: "ListChecks" },
    ],
  },

  // FASE 4 - AUTORIDAD Y CONFIANZA (Pregunta 7)
  {
    id: 7,
    phase: 4,
    phaseName: "Confianza",
    question: "¿Confiarías en un método práctico creado por una médica especializada en diabetes?",
    format: "list",
    options: [
      { id: "7a", text: "Sí, eso me daría mucha más seguridad", weight: 4, icon: "Stethoscope" },
      { id: "7b", text: "Sí, confío en profesionales", weight: 3, icon: "UserCheck" },
      { id: "7c", text: "Tal vez, me gustaría conocerlo", weight: 2, icon: "BookOpen" },
      { id: "7d", text: "No estoy seguro/a", weight: 1, icon: "CircleHelp" },
    ],
    microReward: "¡Excelente! Generando tu plan personalizado... 🔄",
  },
];

export const phaseInfo = {
  1: { name: "Identificación", color: "phase-1", emoji: "💚" },
  2: { name: "Conciencia", color: "phase-2", emoji: "💡" },
  3: { name: "Solución", color: "phase-3", emoji: "🎯" },
  4: { name: "Confianza", color: "phase-4", emoji: "🩺" },
  5: { name: "Tu Solución", color: "phase-5", emoji: "✨" },
};

export type ResultProfile = "high" | "medium" | "low";

export function calculateResult(answers: Record<number, string | string[]>): {
  profile: ResultProfile;
  score: number;
  maxScore: number;
} {
  let totalScore = 0;
  const maxScore = quizQuestions.length * 4;

  quizQuestions.forEach((question) => {
    const selectedOptionIds = answers[question.id];
    if (selectedOptionIds) {
      const ids = Array.isArray(selectedOptionIds) ? selectedOptionIds : [selectedOptionIds];
      ids.forEach((optionId) => {
        const selectedOption = question.options.find((o) => o.id === optionId);
        if (selectedOption) {
          totalScore += selectedOption.weight;
        }
      });
    }
  });

  // Normalize score if multi-select added more than expected
  const normalizedScore = Math.min(totalScore, maxScore);
  const percentage = (normalizedScore / maxScore) * 100;

  let profile: ResultProfile;
  if (percentage >= 70) {
    profile = "high";
  } else if (percentage >= 45) {
    profile = "medium";
  } else {
    profile = "low";
  }

  return { profile, score: normalizedScore, maxScore };
}
