/** ✏️ Edita aquí tu contenido. Todo el portfolio se alimenta de este archivo. */
export interface Project { name: string; description: string; image?: string; tags: string[]; github?: string; demo?: string; }
export interface TechGroup { title: string; items: string[]; }

export const PROFILE = {
  name: 'Manuel Flores Pérez',
  initials: 'MFP',
  role: 'Desarrollador web',
  location: 'Madrid, España',
  tagline: 'Convierto ideas en aplicaciones web que funcionan y se sienten bien.',
  email: 'manufloresperez79@gmail.com',                      // TODO: tu correo personal
  github: 'https://github.com/itoo9727',             // TODO: tu GitHub personal
  linkedin: 'https://www.linkedin.com/in/manuelfloresperez/',   // TODO: tu LinkedIn
};

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
];

export const EXPERIENCE = {
  role: 'Prácticas de desarrollo web',
  company: 'Rocket Nova · Grupo Novayira',
  period: 'Prácticas de formación · 2026',   // TODO: ajusta las fechas exactas
  summary: 'Prácticas en un equipo de desarrollo real, trabajando en backend, automatización y flujo de trabajo con control de versiones.',
  tasks: [
    'Desarrollo de funcionalidades de backend con Node.js y Express.',
    'Uso de Supabase como base de datos y servicio de autenticación.',
    'Trabajo diario con Git: ramas, commits y pull requests con revisión de código.',
    'Creación de automatizaciones y flujos de integración con n8n.',
  ],
  results: [
    'Integración en un equipo real, siguiendo su metodología y revisiones de código.',
    'Entrega de tareas completas mediante pull requests revisadas.',
    'Primeras automatizaciones con n8n puestas en marcha para agilizar procesos.',
  ],
  stack: ['Node.js', 'Express', 'Supabase', 'Git', 'Pull requests', 'n8n'],
  note: 'Por confidencialidad no se incluyen datos internos, de clientes ni código de la empresa.',
};

export const REFERENCE = {
  name: 'Ing. Fernando Escurra',
  detail: 'Referencia profesional · Rocket Nova / Grupo Novayira',
  email: 'fernando@horecarentable.com',
};

export const TECH_GROUPS: TechGroup[] = [
  { title: 'Frontend', items: ['HTML5', 'CSS3 / SCSS', 'JavaScript', 'TypeScript', 'Angular'] },
  { title: 'Backend y datos', items: ['Node.js', 'Express', 'Supabase'] },
  { title: 'Herramientas', items: ['Git y GitHub', 'Pull requests', 'n8n'] },
];

export const PROJECTS: Project[] = [
  { name: 'Portfolio personal', description: 'Esta misma web: portfolio responsive hecho con Angular y TypeScript, con diseño adaptable a móvil y animaciones al hacer scroll.', tags: ['Angular', 'TypeScript', 'SCSS'], github: '#', demo: '#' }, // TODO: enlaces
  { name: 'Proyecto 2', description: 'Un proyecto de plantillas n8n con chatbot integrado consiste en crear flujos de automatización listos para usar.', tags: ['Node.js', 'Express'], github: '#' },
  { name: 'Proyecto 3', description: 'Un proyecto de catálogo de plantillas web (en Framer) consiste en crear diseños profesionales y listos para personalizar que sirven como escaparate comercial', tags: ['JavaScript', 'Supabase'], demo: 'https://drive.google.com/file/d/1d0_gHT-esDzGP3QWm4bxKjhtAUQNOEhy/view?usp=sharing' },
];
