export type Project = {
    code: string;
    title: string;
    summary: string;
    role: string;
    features: string[];
    stack: string;
    thumbnail: string;
    githubUrl: string;
    demoUrl?: string;
};

export const projects: Project[] = [
    {
        code: 'A',
        title: 'Order Management System',
        summary: 'A structured workflow for managing orders from capture through fulfilment, built to make day-to-day operations easier to follow.',
        role: 'Full-stack Developer · DevOps Engineer',
        features: [
            'Clear order lifecycle',
            'Role-aware workflows',
            'Cloud-ready foundation',
        ],
        stack: '.NET 8 · Angular · Azure',
        thumbnail: '/order_management_system.jpg',
        githubUrl: 'https://github.com/joshuawereley/moyo-oms',
    },
    {
        code: 'B',
        title: 'Generic Chain of Responsibility',
        summary: 'Refined a concrete example into a type-safe, reusable generic design pattern using concepts and variadic templates.',
        role: 'Developer · Researcher',
        features: [
            'Concept-checked handlers',
            'Variadic handler chains',
            'Custom fallback policy',
        ],
        stack: 'C++',
        thumbnail: '/chain_of_responsibility.png',
        githubUrl: 'https://github.com/joshuawereley/cos782-assignment-2',
    },
    {
      code: 'C',
      title: 'ClassConnect',
      summary: 'An educational web platform combining a traditional learning hub with interactive 3D models for immersive studying.',
      role: 'Project Manager · Full-stack Developer',
      features: [
            'Interactive 3D models',
            'Hotspot model annotations',
            'Course workspace management',
      ],
      stack: 'Svelte · TypeScript',
      thumbnail: '/class_connect.jpeg',
      githubUrl: 'https://github.com/COS301-SE-2024/ClassConnect',
    },
];