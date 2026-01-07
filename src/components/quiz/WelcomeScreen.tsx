import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Shield, Sparkles } from "lucide-react";
import drMonicaPhoto from "@/assets/dra-monica-miranda.webp";
interface WelcomeScreenProps {
  onStart: () => void;
}
export function WelcomeScreen({
  onStart
}: WelcomeScreenProps) {
  return <div className="min-h-screen bg-gradient-soft flex flex-col">
      {/* Header */}
      <header className="p-4 md:p-6">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">ViveSinPicos</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="max-w-lg w-full text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            Quiz avalado por especialistas
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
            Controla tu glucosa y{" "}
            <span className="text-gradient-primary">adelgaza</span> de forma saludable
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            Responde unas preguntas simples y recibe una recomendación personalizada de la{" "}
            <strong className="text-foreground">Dra. Mónica Miranda</strong>
          </p>

          {/* Doctor Photo */}
          <div className="mb-8 relative">
            <div className="w-40 h-40 mx-auto rounded-full bg-gradient-card shadow-card overflow-hidden border-4 border-card">
              <img src={drMonicaPhoto} alt="Dra. Mónica Miranda - Especialista en Diabetes" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium shadow-soft">
              Dra. Mónica Miranda
            </div>
          </div>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>3 minutos</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              <span>100% confidencial</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>Resultado inmediato</span>
            </div>
          </div>

          {/* CTA Button */}
          <Button onClick={onStart} size="lg" className="group text-lg px-8 py-6 rounded-xl bg-gradient-hero hover:opacity-90 transition-all duration-300 shadow-soft hover:shadow-glow">
            Comenzar el Quiz
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <p className="mt-4 text-xs text-muted-foreground">
            +5,000 personas ya lo completaron
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-xs text-muted-foreground">
        <p>Desarrollado con ❤️ para tu bienestar</p>
      </footer>
    </div>;
}