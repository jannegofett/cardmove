import type { AppConfig } from "@/types/config";
import type { CardItem } from "@/types/card";

// Application constants and configuration
export const APP_CONFIG: AppConfig = {
  GRID: {
    COLUMNS: {
      MOBILE: 1,
      TABLET: 2,
      DESKTOP: 4,
    },
    GAP: 'gap-6',
  },
  ANIMATION: {
    DURATION: 200,
  },
} as const;

// Mock data - in production this would come from an API or CMS
export const cardItems: readonly CardItem[] = [
  {
    id: 1,
    title: "Modern Web Development",
    description: "Latest trends and best practices in web development",
    content: "Explore cutting-edge technologies and methodologies.",
    category: "Technology",
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    id: 2,
    title: "UI/UX Design Principles",
    description: "Essential design principles for better user experiences",
    content: "Learn the fundamentals of creating intuitive interfaces.",
    category: "Design",
    tags: ["Design", "UX", "UI"],
  },
  {
    id: 3,
    title: "Performance Optimization",
    description: "Techniques to improve application performance",
    content: "Discover methods to make your applications faster.",
    category: "Performance",
    tags: ["Optimization", "Speed", "Performance"],
  },
  {
    id: 4,
    title: "Accessibility Standards",
    description: "Building inclusive web applications for everyone",
    content: "Ensure your applications are accessible to all users.",
    category: "Accessibility",
    tags: ["A11y", "Inclusive", "Standards"],
  },
  {
    id: 5,
    title: "API Design Patterns",
    description: "Best practices for designing robust APIs",
    content: "Learn to create scalable and maintainable APIs.",
    category: "Backend",
    tags: ["API", "REST", "GraphQL"],
  },
  {
    id: 6,
    title: "Testing Strategies",
    description: "Comprehensive testing approaches for web applications",
    content: "Implement effective testing strategies for quality assurance.",
    category: "Testing",
    tags: ["Testing", "QA", "Automation"],
  },
  {
    id: 7,
    title: "Security Best Practices",
    description: "Protecting applications from common vulnerabilities",
    content: "Secure your applications against potential threats.",
    category: "Security",
    tags: ["Security", "Authentication", "Authorization"],
  },
  {
    id: 8,
    title: "DevOps & Deployment",
    description: "Streamlining development and deployment workflows",
    content: "Optimize your development and deployment processes.",
    category: "DevOps",
    tags: ["CI/CD", "Docker", "AWS"],
  },
  {
    id: 9,
    title: "Database Design",
    description: "Principles of effective database architecture",
    content: "Design efficient and scalable database solutions.",
    category: "Database",
    tags: ["SQL", "NoSQL", "Architecture"],
  },
  {
    id: 10,
    title: "Mobile Development",
    description: "Creating responsive and mobile-first applications",
    content: "Build applications that work seamlessly on all devices.",
    category: "Mobile",
    tags: ["Responsive", "Mobile", "PWA"],
  },
  {
    id: 11,
    title: "Code Quality",
    description: "Maintaining clean, readable, and maintainable code",
    content: "Write code that stands the test of time.",
    category: "Quality",
    tags: ["Clean Code", "Refactoring", "Standards"],
  },
  {
    id: 12,
    title: "Team Collaboration",
    description: "Effective collaboration in development teams",
    content: "Foster productive teamwork and communication.",
    category: "Collaboration",
    tags: ["Teamwork", "Communication", "Agile"],
  },
] as const;

// Utility functions for data manipulation
export const getCardById = (id: number): CardItem | undefined =>
  cardItems.find((card) => card.id === id);

export const getCardsByCategory = (category: string): readonly CardItem[] =>
  cardItems.filter((card) => card.category === category);

export const getUniqueCategories = (): readonly string[] =>
  [...new Set(cardItems.map((card) => card.category).filter((category): category is string => Boolean(category)))];
