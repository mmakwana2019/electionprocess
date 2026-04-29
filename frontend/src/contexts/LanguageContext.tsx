import React, { createContext, useContext, useState, type ReactNode } from 'react';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    nav_home: "Home",
    nav_map: "Polling Map",
    nav_quiz: "Civic Quiz",
    nav_register: "Register",
    hero_badge: "Your Vote, Your Voice",
    hero_title: "Empowering Citizens Through Education",
    hero_subtitle: "Navigate the election process with confidence. Find your polling location, understand your rights, and get answers from our AI-powered civic assistant.",
    hero_btn_map: "Find Polling Location",
    hero_btn_quiz: "Take Civic Quiz",
    feat_map_title: "Interactive Polling Maps",
    feat_map_text: "Easily locate your nearest polling stations based on your address. Get directions and view operating hours instantly.",
    feat_walk_title: "Step-by-Step Walkthroughs",
    feat_walk_text: "Demystify the voting process. From mail-in ballots to early voting, we break down complex requirements into easy steps.",
    feat_ai_title: "AI Civic Assistant",
    feat_ai_text: "Have questions? Our AI assistant, powered by Google Gemini, provides accurate, impartial answers to your election queries.",
    map_title: "Find Your Polling Station",
    map_subtitle: "Locate where you need to go to cast your ballot.",
    map_search_placeholder: "Search locations...",
    quiz_title: "Civic Knowledge Quiz",
    quiz_subtitle: "Test your understanding of the election process.",
    quiz_completed: "Quiz Completed!",
    quiz_score: "Your Score",
    quiz_retake: "Retake Quiz",
    assistant_welcome: "Hello! I'm CivicHub, your AI election assistant. How can I help you understand the voting process today?",
    assistant_placeholder: "Ask a question...",
  },
  es: {
    nav_home: "Inicio",
    nav_map: "Mapa Electoral",
    nav_quiz: "Cuestionario Cívico",
    nav_register: "Registrarse",
    hero_badge: "Tu Voto, Tu Voz",
    hero_title: "Empoderando a los Ciudadanos a través de la Educación",
    hero_subtitle: "Navega por el proceso electoral con confianza. Encuentra tu centro de votación, comprende tus derechos y obtén respuestas de nuestro asistente cívico impulsado por IA.",
    hero_btn_map: "Buscar Centro de Votación",
    hero_btn_quiz: "Hacer Cuestionario",
    feat_map_title: "Mapas Electorales Interactivos",
    feat_map_text: "Localiza fácilmente tus centros de votación más cercanos según tu dirección. Obtén indicaciones y consulta los horarios de atención al instante.",
    feat_walk_title: "Guías Paso a Paso",
    feat_walk_text: "Desmitifica el proceso de votación. Desde el voto por correo hasta la votación anticipada, desglosamos los requisitos complejos en pasos sencillos.",
    feat_ai_title: "Asistente Cívico de IA",
    feat_ai_text: "¿Tienes preguntas? Nuestro asistente de IA, impulsado por Google Gemini, proporciona respuestas precisas e imparciales a tus consultas electorales.",
    map_title: "Encuentra tu Centro de Votación",
    map_subtitle: "Localiza a dónde debes ir para emitir tu voto.",
    map_search_placeholder: "Buscar ubicaciones...",
    quiz_title: "Cuestionario de Conocimiento Cívico",
    quiz_subtitle: "Pon a prueba tu comprensión del proceso electoral.",
    quiz_completed: "¡Cuestionario Completado!",
    quiz_score: "Tu Puntuación",
    quiz_retake: "Volver a hacer",
    assistant_welcome: "¡Hola! Soy CivicHub, tu asistente electoral de IA. ¿Cómo puedo ayudarte a entender el proceso de votación hoy?",
    assistant_placeholder: "Haz una pregunta...",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return (translations[language] as any)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
