import { QuizContainer } from "@/components/quiz/QuizContainer";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>ViveSinPicos - Quiz: ¿Comes con miedo a los picos de glucosa?</title>
        <meta
          name="description"
          content="Descubre cómo comer sin miedo a los picos de glucosa. Quiz personalizado creado por la Dra. Mónica Miranda, especialista en diabetes."
        />
        <meta name="keywords" content="diabetes, prediabetes, glucosa, alimentación, recetas, picos de glucosa" />
      </Helmet>
      <QuizContainer />
    </>
  );
};

export default Index;
