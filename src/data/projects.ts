export type ProjectDetails = {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  image?: string;
  caseStudy?: {
    role: string;
    about: string;
    features: string[];
    challenges?: string[];
    innerImage: string;
    deliverables?: string[];
    iconName?: string;
    customIcon?: string;
  };
};

export const projects: ProjectDetails[] = [
  { 
    id: "saba-hospitality", 
    title: "SABA Hospitality", 
    desc: "Full-stack development built with React, Laravel, Material UI, Redux Toolkit, and Postgres.", 
    tags: ["React", "Laravel", "Material UI", "Redux Toolkit", "Postgres"], 
    image: "/saba-project.png",
    caseStudy: {
      role: "Full-stack Developer (Frontend-Focused)",
      about: "SABA Hospitality provides AI-driven digital solutions for hotels, serviced apartments, and restaurants, designed to enhance guest experiences and streamline operations. Their technology includes contactless digital compendiums, mobile ordering, and an AI chatbot, used across 30+ countries. Founded by industry professionals in 2018, it focuses on reducing staff workloads while boosting revenue.",
      features: [
        "Built and maintained 15+ responsive UI screens using React.js and Material UI, ensuring consistent design across devices.",
        "Managed complex global state using Redux Toolkit to provide seamless data flow and improve performance.",
        "Created and integrated Laravel-based REST APIs with a Postgres database for robust backend functionality.",
        "Implemented Progressive Web App (PWA) features and role-based access control (RBAC) to enhance security and accessibility.",
        "Conducted code cleaning, bug fixing, and provided ongoing professional technical support for both frontend and backend modules.",
        "Participated in production deployments and performance monitoring to ensure stable booking and user flows."
      ],
      challenges: [
        "Optimizing PWA performance for consistent guest experiences across various mobile devices and network conditions.",
        "Complexity in managing global state for 15+ interactive screens using Redux Toolkit.",
        "Coordinating seamless integration between React.js frontend and Laravel REST APIs while maintaining role-based security."
      ],
      innerImage:"/saba-project.png",
      deliverables: ["Responsive UI Design", "API Development", "PWA Implementation", "RBAC Integration", "Technical Support"],
      iconName: "Hotel",
      customIcon: "/saba.png"
    }
  },
  { 
    id: "bandhan-bank", 
    title: "Bandhan Bank", 
    desc: "Frontend Developer - High-performance banking application with dynamic UI components, REST API integration, and performance-optimized architecture.", 
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "ShadCN UI", "Zustand", "Zod", "TanStack Query"], 
    image: "/bandhanBank.png",
    caseStudy: {
      role: "Frontend Developer",
      about: "Led the frontend development of the Bandhan Bank application, focusing on creating a scalable, maintainable, and high-performance digital banking experience. The project involved building complex UI components, managing global state, and optimizing data-fetching strategies.",
      features: [
        "Built 30+ dynamic UI components using Next.js, TypeScript, Tailwind CSS, ShadCN UI, Zustand, Zod, and TanStack Query, improving frontend scalability and maintainable architecture.",
        "Integrated multiple REST APIs and managed global/server state efficiently for high-performance user experiences.",
        "Designed complex form handling and schema validation using Zod, improving data accuracy and reducing frontend validation errors by ~35%.",
        "Optimized rendering and data-fetching strategies and collaborated with backend teams for smooth API integration across environments, improving page performance by ~25%."
      ],
      challenges: [
        "Ensuring strict type safety across 30+ complex, dynamic UI components to prevent runtime errors.",
        "Managing highly coordinated state for real-time banking data with zero overhead using Zustand and TanStack Query.",
        "Implementing high-performance form validation logic with Zod to maintain responsiveness even in large data-entry workflows."
      ],
      innerImage: "/bandhanBank.png",
      deliverables: ["Dynamic UI Components", "State Management Layer", "Schema Validation Strategy", "Performance Optimization"],
      iconName: "Landmark",
      customIcon: "/bandhan-bank.png"
    }
  },
  { 
    id: "news-portal", 
    title: "News-Portal", 
    desc: "Frontend Developer - A modern news consumption platform featuring responsive interfaces, robust authentication, and role-based access control.", 
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "ShadCN UI", "Zustand", "TanStack Query", "Zod"], 
    image: "/newsPortal.png",
    caseStudy: {
      role: "Frontend Developer",
      about: "News-Portal is a high-performance publishing platform designed for seamless news delivery. As a frontend developer, I focused on creating a responsive user experience, building a library of reusable components, and implementing a secure multi-role authentication system.",
      features: [
        "Designed user-friendly and responsive interfaces using Next.js, TypeScript, Tailwind CSS, ShadCN UI, Zustand, TanStack Query, and Zod.",
        "Developed 25+ reusable components, reducing duplicate code by ~30% and improving development efficiency.",
        "Built authentication and role-based access control (3+ roles) with secure protected route handling.",
        "Supported staging and production deployments, resolving 15+ production issues to ensure stable and reliable releases."
      ],
      challenges: [
        "Architecting a secure and scalable RBAC system for 3+ distinct user roles within a Next.js environment.",
        "Ensuring consistent responsiveness and performance across 25+ reusable components with tailored styling.",
        "Orchestrating smooth multi-environment deployments while maintaining zero-downtime stability."
      ],
      innerImage: "/newsPortal.png",
      deliverables: ["Responsive UI/UX", "Reusable Component Library", "RBAC System", "Production-Ready Deployment"],
    }
  },
];
