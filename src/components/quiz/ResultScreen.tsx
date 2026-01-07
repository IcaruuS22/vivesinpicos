import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import type { ResultProfile } from "@/data/quizQuestions";
import { ArrowRight, CheckCircle2, Heart, Smartphone, Sparkles, Utensils, Clock, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { CountdownTimer } from "./CountdownTimer";
import appScreenshot1 from "@/assets/app-screenshot-1.png";
import appScreenshot2 from "@/assets/app-screenshot-2.png";
import appScreenshot3 from "@/assets/app-screenshot-3.png";
import food1 from "@/assets/food-1.webp";
import food2 from "@/assets/food-2.webp";
import food3 from "@/assets/food-3.webp";
import food4 from "@/assets/food-4.webp";
import food5 from "@/assets/food-5.webp";
import food6 from "@/assets/food-6.webp";
interface ResultScreenProps {
  profile: ResultProfile;
  score: number;
  maxScore: number;
}
const resultContent = {
  high: {
    title: "¿Por qué tu cuerpo reacciona así? Mira cómo 'resetear' tu glucosa en 24h 👇",
    urgency: "alta",
    color: "text-secondary"
  },
  medium: {
    title: "Tienes dudas que afectan tu alimentación diaria",
    subtitle: "No estás solo/a en esto.",
    urgency: "moderada",
    color: "text-phase-2"
  },
  low: {
    title: "Vas por buen camino, pero puedes mejorar",
    subtitle: "La prevención es la mejor medicina.",
    urgency: "preventiva",
    color: "text-primary"
  }
};
const features = [{
  icon: Utensils,
  title: "Recetas Seguras",
  description: "Desayuno, comida, cena y colaciones pensadas para ti"
}, {
  icon: Sparkles,
  title: "Menús Organizados",
  description: "Planificación semanal sin complicaciones"
}, {
  icon: Heart,
  title: "Sin Miedo",
  description: "Alimentos que no disparan tu glucosa"
}, {
  icon: Smartphone,
  title: "En tu Celular",
  description: "Acceso inmediato desde cualquier lugar"
}];
const videoTestimonials = [{
  name: "Testimonio 1",
  vimeoId: "1150188874"
}, {
  name: "Testimonio 2",
  vimeoId: "1150183472"
}, {
  name: "Testimonio 3",
  vimeoId: "1150177545"
}];
const appScreenshots = [appScreenshot1, appScreenshot2, appScreenshot3];
const foodImages = [
  { src: food1, alt: "Champiñones rellenos con verduras" },
  { src: food2, alt: "Carnes asadas" },
  { src: food3, alt: "Platillos de pollo" },
  { src: food4, alt: "Filetes con brócoli" },
  { src: food5, alt: "Pescado con pasta" },
  { src: food6, alt: "Brochetas de pollo" },
];

function FoodGallerySection() {
  return (
    <section className="mb-10 animate-slide-up" style={{ animationDelay: "180ms" }}>
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-foreground mb-2 font-sans">
          Recetas deliciosas te esperan
        </h3>
        <p className="text-muted-foreground">
          Comidas que sí puedes disfrutar sin preocuparte
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {foodImages.map((food, index) => (
          <div
            key={index}
            className="relative rounded-xl overflow-hidden aspect-square shadow-soft hover:shadow-card transition-shadow duration-300"
          >
            <img
              src={food.src}
              alt={food.alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function AppScreenshotsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const goToPrevious = () => {
    setCurrentIndex(prev => prev === 0 ? appScreenshots.length - 1 : prev - 1);
  };
  const goToNext = () => {
    setCurrentIndex(prev => prev === appScreenshots.length - 1 ? 0 : prev + 1);
  };
  return <section className="mb-10 animate-slide-up" style={{
    animationDelay: "150ms"
  }}>
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-foreground mb-2 font-sans">
          Conoce el App ViveSinPicos
        </h3>
        <p className="text-muted-foreground">
          Mira cómo la app te ayuda a organizar tu alimentación
        </p>
      </div>
      <div className="relative flex items-center justify-center">
        {/* Previous Arrow */}
        <button onClick={goToPrevious} className="absolute left-0 z-10 p-2 rounded-full bg-card/80 backdrop-blur-sm border border-border shadow-soft hover:bg-card transition-colors" aria-label="Imagen anterior">
          <ChevronLeft className="w-6 h-6 text-foreground" />
        </button>

        {/* Image */}
        <div className="flex justify-center px-12">
          <img src={appScreenshots[currentIndex]} alt={`ViveSinPicos - Pantalla ${currentIndex + 1}`} className="w-56 md:w-64 rounded-3xl shadow-card border border-border transition-all duration-300" />
        </div>

        {/* Next Arrow */}
        <button onClick={goToNext} className="absolute right-0 z-10 p-2 rounded-full bg-card/80 backdrop-blur-sm border border-border shadow-soft hover:bg-card transition-colors" aria-label="Siguiente imagen">
          <ChevronRight className="w-6 h-6 text-foreground" />
        </button>
      </div>

      {/* Dots indicator */}
      <div className="flex justify-center gap-2 mt-4">
        {appScreenshots.map((_, index) => <button key={index} onClick={() => setCurrentIndex(index)} className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-primary w-6" : "bg-muted-foreground/30"}`} aria-label={`Ir a imagen ${index + 1}`} />)}
      </div>
    </section>;
}

const HOTMART_URL = "https://pay.hotmart.com/Q103502518S?off=adkptje0&checkoutMode=10";
const VSL_VIDEO_ID = "6953077aed1852c895e25399";
const VSL_ACCOUNT_ID = "bf456b08-0a37-4db0-a208-2d71250d3082";

const SOCIAL_PROOF_NAMES = [
  "María G. de Ciudad de México",
  "Alejandro R. de Guadalajara",
  "Patricia L. de Monterrey",
  "Carlos M. de Puebla",
  "Sofía T. de Tijuana",
  "Juan P. de León",
  "Carmen S. de Mérida",
  "Roberto H. de Cancún",
  "Ana M. de Veracruz",
  "Luis G. de Toluca"
];

function SocialProofNotification() {
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    const showNotification = () => {
      const randomName = SOCIAL_PROOF_NAMES[Math.floor(Math.random() * SOCIAL_PROOF_NAMES.length)];
      setName(randomName);
      setVisible(true);

      setTimeout(() => {
        setVisible(false);
      }, 4000);
    };

    const initialTimer = setTimeout(showNotification, 5000);
    const interval = setInterval(() => {
      showNotification();
    }, 15000 + Math.random() * 10000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 animate-slide-up max-w-[90vw] md:max-w-xs pointer-events-none">
      <div className="bg-card/95 backdrop-blur-sm border border-border shadow-lg rounded-xl p-4 flex items-center gap-3 pointer-events-auto">
        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
          <span className="text-xl">🛒</span>
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">
            {name}
          </p>
          <p className="text-xs text-muted-foreground">
            acaba de adquirir ViveSinPicos
          </p>
          <p className="text-[10px] text-green-600 font-semibold mt-0.5">
            Hace unos instantes
          </p>
        </div>
      </div>
    </div>
  );
}

export function ResultScreen({
  profile,
  score,
  maxScore
}: ResultScreenProps) {
  const content = resultContent[profile];
  const percentage = Math.round(score / maxScore * 100);
  return <div className="min-h-screen bg-gradient-soft">
      

      <main className="max-w-3xl mx-auto px-4 py-8 md:py-12">

        {/* Result Header */}
        <section className="text-center mb-6 animate-slide-up" style={{
        animationDelay: "50ms"
      }}>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-hero shadow-glow mb-6 animate-scale-in">
            <CheckCircle2 className="w-10 h-10 text-primary-foreground" />
          </div>

          <div className="mb-4">
            <span className="inline-block px-4 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium">
              ¡Análisis Completado!
            </span>
          </div>

          <h1 className={`text-2xl md:text-3xl font-bold mb-3 font-sans ${content.color}`}>
            {content.title}
          </h1>

          <p className="text-lg text-muted-foreground mb-6">{content.subtitle}</p>
        </section>

        <section className="mb-6 animate-fade-in">
          <div className="rounded-2xl overflow-hidden shadow-card border border-border">
            <div style={{ position: "relative", paddingTop: "56.25%" }}>
              <iframe
                src={`https://scripts.converteai.net/${VSL_ACCOUNT_ID}/players/${VSL_VIDEO_ID}/v4/embed.html`}
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                title="Video de presentación"
              />
            </div>
          </div>
        </section>

        {/* Urgency/Compatibility Section */}
        <section className="text-center mb-10 animate-slide-up" style={{
        animationDelay: "100ms"
      }}>
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-card shadow-card">
            <div className="text-left">
              <p className="text-xs text-muted-foreground">Nivel de urgencia</p>
              <p className={`text-lg font-bold capitalize ${content.color}`}>{content.urgency}</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-left">
              <p className="text-xs text-muted-foreground">Compatibilidad</p>
              <p className="text-lg font-bold text-primary">{percentage}%</p>
            </div>
          </div>
        </section>

        <FoodGallerySection />

        {/* Solution Section */}
        <section className="mb-10 animate-slide-up" style={{
        animationDelay: "100ms"
      }}>
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 font-sans">
              Tu solución: <span className="text-gradient-primary">ViveSinPicos</span>
            </h2>
            <p className="text-muted-foreground">
              Todo lo que necesitas para comer bien, en una sola app
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => <div key={feature.title} className="p-4 md:p-6 rounded-xl bg-card border border-border hover:shadow-soft hover:border-primary/30 transition-all duration-300" style={{
            animationDelay: `${(index + 3) * 100}ms`
          }}>
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-3">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>)}
          </div>
        </section>

        <section className="mb-8 animate-slide-up" style={{ animationDelay: "50ms" }}>
          <div className="text-center mb-3">
          </div>
          <div className="p-6 rounded-2xl bg-card shadow-card border border-border text-center">
            <div className="mb-4">
              <CountdownTimer initialMinutes={30} />
            </div>
            <p className="text-muted-foreground mb-2">Valor original</p>
            <p className="text-2xl text-muted-foreground line-through mb-2">$29,90</p>
            <p className="text-sm text-destructive font-medium mb-2">¡Solo por los próximos 30 minutos!</p>
            <p className="text-5xl font-bold text-primary mb-4">$6,90</p>
            <p className="text-sm text-muted-foreground mb-6">Acceso de por vida al app ViveSinPicos</p>
            
            <div className="flex flex-col gap-2 items-center mb-6">
              <div className="flex items-center gap-3 w-full max-w-xs">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground font-medium text-left">Acceso Inmediato en el Celular</span>
              </div>
              <div className="flex items-center gap-3 w-full max-w-xs">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground font-medium text-left">+200 Recetas Seguras</span>
              </div>
              <div className="flex items-center gap-3 w-full max-w-xs">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground font-medium text-left">Menús Semanales Listos</span>
              </div>
              <div className="flex items-center gap-3 w-full max-w-xs">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground font-medium text-left">Listas de compras Semanales</span>
              </div>
              <div className="flex items-center gap-3 w-full max-w-xs">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground font-medium text-left">Suporte Continuo</span>
              </div>
            </div>

            <Button
              size="lg"
              className="group text-base px-6 py-5 rounded-xl bg-gradient-hero hover:opacity-90 transition-all duration-300 shadow-glow w-full max-w-md mx-auto animate-pulse-scale"
              asChild
            >
              <a
                href={HOTMART_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Quiero ViveSinPicos Ahora
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </a>
            </Button>
          </div>
        </section>

        <AppScreenshotsCarousel />

        

        {/* Video Testimonials */}
        <section className="mb-10 animate-slide-up" style={{
        animationDelay: "300ms"
      }}>
          <h3 className="text-lg font-bold text-foreground mb-4 text-center">
            Lo que dicen nuestros usuarios
          </h3>
          
          {/* First video - Full width */}
          

          {/* Remaining videos - Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {videoTestimonials.slice(1).map(testimonial => <div key={testimonial.vimeoId} className="rounded-xl bg-card border border-border overflow-hidden">
                <div style={{
              position: "relative",
              paddingTop: "56.25%"
            }}>
                  <iframe src={`https://player.vimeo.com/video/${testimonial.vimeoId}?badge=0&autopause=0&player_id=0&app_id=58479`} style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%"
              }} frameBorder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media" title={testimonial.name} />
                </div>
              </div>)}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center animate-slide-up" style={{
        animationDelay: "400ms"
      }}>
          <div className="p-8 rounded-2xl bg-gradient-hero text-primary-foreground shadow-glow">
            <CountdownTimer initialMinutes={30} />
            
            <h2 className="text-2xl md:text-3xl font-bold mb-4 mt-4 font-sans">
              ¿Listo/a para comer sin miedo?
            </h2>
            
            <div className="mb-4">
              <p className="text-primary-foreground/70 line-through text-lg">$29,90</p>
              <p className="text-4xl font-bold">$6,90</p>
              <p className="text-sm text-primary-foreground/80">Oferta válida por 30 minutos</p>
            </div>

            <p className="text-primary-foreground/90 mb-6 max-w-md mx-auto">
              Accede ahora a ViveSinPicos y recibe recetas seguras para cada comida del día.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4" />
                <span>Acceso inmediato</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Shield className="w-4 h-4" />
                <span>Garantía de satisfacción</span>
              </div>
            </div>

            <Button size="lg" className="group text-base px-6 py-5 rounded-xl bg-card text-primary hover:bg-card/90 transition-all duration-300 shadow-card w-full max-w-sm mx-auto animate-pulse-scale" asChild>
              <a
                href={HOTMART_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Quiero ViveSinPicos Ahora
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </a>
            </Button>

            <p className="mt-4 text-sm text-primary-foreground/70">
              Más de 5,000 personas ya transformaron su alimentación
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center border-t border-border bg-card/50">
        <p className="text-sm text-muted-foreground">
          © 2024 ViveSinPicos. Todos los derechos reservados.
        </p>
      </footer>

      <SocialProofNotification />
    </div>;
}
