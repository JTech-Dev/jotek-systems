import type { ProjectFeatureIcon } from "../components/projects/ProjectFeatureCard";

export type LocalizedText = {
  en: string;
  es: string;
};

export type ProjectFeature = {
  title: LocalizedText;
  description: LocalizedText;
  icon: ProjectFeatureIcon;
};

export type ProjectStatus = "available" | "beta" | "development" | "comingSoon";

export type Project = {
  id: string;
  name: string;
  status: ProjectStatus;
  shortDescription: LocalizedText;
  description: LocalizedText;
  about: LocalizedText;
  website: string;
  logo: string;
  background: string;
  platforms: string[];
  features: ProjectFeature[];
  screenshots: string[];
};

export const projects: Project[] = [
  {
    id: "macroit",
    name: "MacroIt",
    status: "available",
    shortDescription: {
      en: "Track macros. Eat smarter.",
      es: "Registra tus macros. Come más inteligente.",
    },
    description: {
      en: "A nutrition and wellness app for tracking macros, food, water, health insights, and daily progress across iPhone and Apple Watch.",
      es: "Una app de nutrición y bienestar para registrar macros, alimentos, agua, datos de salud y progreso diario desde iPhone y Apple Watch.",
    },
    about: {
      en: "MacroIt brings nutrition tracking, wellness insights, and everyday progress into one focused experience designed for iPhone and Apple Watch.",
      es: "MacroIt reúne el seguimiento nutricional, datos de bienestar y el progreso diario en una experiencia enfocada diseñada para iPhone y Apple Watch.",
    },
    website: "https://macroit.fit",
    logo: "/images/projects/macroit/macroit-logo.png",
    background: "/images/projects/macroit/macroit-background.jpg",
    platforms: ["iPhone", "Apple Watch"],
    features: [
      {
        icon: "macros",
        title: {
          en: "Macro tracking",
          es: "Seguimiento de macros",
        },
        description: {
          en: "Track calories, protein, carbohydrates, fat, and daily nutrition progress.",
          es: "Registra calorías, proteínas, carbohidratos, grasas y tu progreso nutricional diario.",
        },
      },
      {
        icon: "utensils",
        title: {
          en: "Food & water logging",
          es: "Registro de alimentos y agua",
        },
        description: {
          en: "Keep food and hydration tracking together as part of your daily routine.",
          es: "Mantén el registro de alimentos e hidratación juntos como parte de tu rutina diaria.",
        },
      },
      {
        icon: "sparkles",
        title: {
          en: "AI food analysis",
          es: "Análisis de alimentos con IA",
        },
        description: {
          en: "Analyze food with AI to help make nutrition logging faster and easier.",
          es: "Analiza alimentos con IA para hacer el registro nutricional más rápido y sencillo.",
        },
      },
      {
        icon: "health",
        title: {
          en: "Health insights",
          es: "Datos de salud",
        },
        description: {
          en: "Bring supported health and activity information into your nutrition experience.",
          es: "Integra información compatible de salud y actividad en tu experiencia nutricional.",
        },
      },
      {
        icon: "watch",
        title: {
          en: "Apple Watch experience",
          es: "Experiencia en Apple Watch",
        },
        description: {
          en: "Access key tracking features and progress directly from Apple Watch.",
          es: "Accede a funciones clave de seguimiento y progreso directamente desde Apple Watch.",
        },
      },
      {
        icon: "trophy",
        title: {
          en: "Achievements & progress",
          es: "Logros y progreso",
        },
        description: {
          en: "Stay engaged with achievements and progress built around consistent daily habits.",
          es: "Mantente motivado con logros y progreso basados en hábitos diarios consistentes.",
        },
      },
    ],
    screenshots: [
      "/images/projects/macroit/screenshots/dashboard.png",
      "/images/projects/macroit/screenshots/ai-scan.png",
      "/images/projects/macroit/screenshots/health.png",
      "/images/projects/macroit/screenshots/apple-watch-dashboard.png",
    ],
  },

  {
    id: "teccio",
    name: "Teccio",
    status: "available",
    shortDescription: {
      en: "Plan once. Publish all week.",
      es: "Planifica una vez. Publica toda la semana.",
    },
    description: {
      en: "A social media workspace for planning, reviewing, scheduling, and publishing content across multiple social platforms from one place.",
      es: "Un espacio de trabajo para planificar, revisar, programar y publicar contenido en múltiples plataformas sociales desde un solo lugar.",
    },
    about: {
      en: "Teccio is designed to reduce the daily rush of managing social media by bringing planning, review, scheduling, and publishing into one workspace.",
      es: "Teccio está diseñado para reducir la improvisación diaria al manejar redes sociales, reuniendo planificación, revisión, programación y publicación en un solo espacio de trabajo.",
    },
    website: "https://teccio.app",
    logo: "/images/projects/teccio/teccio-logo.png",
    background: "/images/projects/teccio/teccio-background.png",
    platforms: ["Web"],
    features: [
      {
        icon: "calendar",
        title: {
          en: "Content planning",
          es: "Planificación de contenido",
        },
        description: {
          en: "Organize upcoming social content from a focused planning workspace.",
          es: "Organiza el contenido próximo para redes sociales desde un espacio de planificación enfocado.",
        },
      },
      {
        icon: "calendar",
        title: {
          en: "Post scheduling",
          es: "Programación de publicaciones",
        },
        description: {
          en: "Prepare content ahead of time and schedule posts for supported social platforms.",
          es: "Prepara contenido con anticipación y programa publicaciones para plataformas sociales compatibles.",
        },
      },
      {
        icon: "share",
        title: {
          en: "Multi-platform workflow",
          es: "Flujo multiplataforma",
        },
        description: {
          en: "Manage social publishing workflows across multiple platforms from one place.",
          es: "Administra flujos de publicación para múltiples plataformas desde un solo lugar.",
        },
      },
      {
        icon: "sparkles",
        title: {
          en: "AI-assisted content",
          es: "Contenido asistido por IA",
        },
        description: {
          en: "Use AI tools to help create and refine social media content.",
          es: "Utiliza herramientas de IA para ayudar a crear y mejorar contenido para redes sociales.",
        },
      },
      {
        icon: "image",
        title: {
          en: "AI image generation",
          es: "Generación de imágenes con IA",
        },
        description: {
          en: "Generate original images with AI to complement your social media content without leaving Teccio.",
          es: "Genera imágenes originales con IA para complementar tu contenido de redes sociales sin salir de Teccio.",
        },
      },
      {
        icon: "sparkles",
        title: {
          en: "Generate My Week",
          es: "Genera Mi Semana",
        },
        description: {
          en: "Generate a complete week of social content to turn weekly planning into a faster, more focused workflow.",
          es: "Genera una semana completa de contenido para convertir la planificación semanal en un flujo de trabajo más rápido y enfocado.",
        },
      },
    ],
    screenshots: [
      "/images/projects/teccio/screenshots/teccio-dashboard.png",
      "/images/projects/teccio/screenshots/teccio-create-post.png",
      "/images/projects/teccio/screenshots/teccio-generate-my-week.png",
      "/images/projects/teccio/screenshots/teccio-generate-image.png",
      "/images/projects/teccio/screenshots/teccio-posts.png",
      "/images/projects/teccio/screenshots/teccio-analytics.png",
      "/images/projects/teccio/screenshots/teccio-website-analytics.png",
    ],
  },

  {
    id: "dinage",
    name: "Dinage",
    status: "development",

    shortDescription: {
      en: "Your content. Every screen. All under control.",
      es: "Tu contenido. Cada pantalla. Todo bajo control.",
    },

    description: {
      en: "A digital signage platform for organizing content, building playlists, scheduling media, and managing screens from one centralized workspace.",
      es: "Una plataforma de señalización digital para organizar contenido, crear listas de reproducción, programar contenido multimedia y administrar pantallas desde un espacio de trabajo centralizado.",
    },

    about: {
      en: "Dinage simplifies digital signage management by bringing content organization, playlist creation, scheduling, and screen management into one platform. Designed to make managing digital displays easier, whether you're working with one screen or multiple locations.",
      es: "Dinage simplifica la administración de señalización digital al reunir la organización de contenido, creación de listas de reproducción, programación y gestión de pantallas en una sola plataforma. Diseñado para facilitar el manejo de pantallas digitales, ya sea una sola pantalla o múltiples ubicaciones.",
    },

    website: "https://dinage.app",

    logo: "/images/projects/dinage/dinage-logo.png",
    background: "/images/projects/dinage/dinage-background.jpg",

    platforms: ["Web"],

    features: [
      {
        icon: "dashboard",
        title: {
          en: "Centralized screen management",
          es: "Administración centralizada de pantallas",
        },
        description: {
          en: "Organize and manage your digital displays from one centralized workspace.",
          es: "Organiza y administra tus pantallas digitales desde un espacio de trabajo centralizado.",
        },
      },
      {
        icon: "image",
        title: {
          en: "Content management",
          es: "Gestión de contenido",
        },
        description: {
          en: "Keep your digital signage content organized and ready to display.",
          es: "Mantén organizado tu contenido de señalización digital y listo para mostrar.",
        },
      },
      {
        icon: "calendar",
        title: {
          en: "Content scheduling",
          es: "Programación de contenido",
        },
        description: {
          en: "Schedule content to control what appears on your screens and when.",
          es: "Programa contenido para controlar qué aparece en tus pantallas y cuándo.",
        },
      },
      {
        icon: "share",
        title: {
          en: "Playlist management",
          es: "Administración de listas de reproducción",
        },
        description: {
          en: "Build and organize playlists to manage the content displayed across your screens.",
          es: "Crea y organiza listas de reproducción para administrar el contenido que aparece en tus pantallas.",
        },
      },
      {
        icon: "cloud",
        title: {
          en: "Remote management",
          es: "Administración remota",
        },
        description: {
          en: "Manage your digital signage content and screens from anywhere.",
          es: "Administra el contenido y las pantallas de tu señalización digital desde cualquier lugar.",
        },
      },
      {
        icon: "sparkles",
        title: {
          en: "Dina AI — Context-aware assistant",
          es: "Dina AI — Asistente con contexto",
        },
        description: {
          en: "Ask Dina questions about Dinage features or your current workspace. With page-aware context, she can answer questions about your screens, including how many you have and which are offline.",
          es: "Hazle preguntas a Dina sobre las funciones de Dinage o tu espacio de trabajo actual. Con contexto de la página, puede responder cuántas pantallas tienes y cuáles están desconectadas.",
        },
      },
    ],

    screenshots: [
      "/images/projects/dinage/dinage-screens.png",
      "/images/projects/dinage/dinage-studio.png",
      "/images/projects/dinage/dinage-dina.png",
      "/images/projects/dinage/dinage-playlists.png",
      "/images/projects/dinage/dinage-playlist-items.png",
      "/images/projects/dinage/dinage-media.png",
      "/images/projects/dinage/dinage-image-generator.png",
      "/images/projects/dinage/dinage-landing.png",
    ],
  },
];
