import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export const heroData = {
  name: 'Nahuel Gonzalo Arevalo',
  title: 'Desarrollador Frontend',
  subtitle: 'Creando Experiencias Web Intuitivas y de Alto Rendimiento',
  introduction:
    'Hola, soy Nahuel G. Arevalo, un desarrollador Frontend apasionado con base en Santa Fe, Argentina. Me especializo en la creación de interfaces de usuario atractivas e intuitivas y en la construcción de componentes reutilizables y eficientes. Mi objetivo es transformar ideas en experiencias digitales fluidas y funcionales.',
  cta1: 'Ver mis proyectos',
  cta2: 'Contactarme',
};

export const aboutData = {
  title: 'Sobre Mí',
  body1:
    '¡Hola! Soy Nahuel, un desarrollador web con un fuerte enfoque en el Frontend. Aunque no cuento con experiencia laboral formal, mi dedicación me ha llevado a construir proyectos complejos de forma autodidacta, donde he podido aplicar y validar mis conocimientos en tecnologías clave como JavaScript (ES6+), TypeScript y React.',
  body2:
    'Mi objetivo es simple: escribir código limpio, escalable y eficiente que se traduzca en productos digitales sólidos. Disfruto enfrentando desafíos lógicos y me mantengo en constante aprendizaje para estar al día con las mejores prácticas de la industria. Estoy convencido de que la tecnología es una herramienta para solucionar problemas reales, y estoy ansioso por aportar mi perspectiva y mis habilidades a un equipo dinámico.',
  skillsTitle: 'Mis Herramientas Principales',
  skillsBody:
    'Tengo una sólida experiencia trabajando con React para la construcción de interfaces, Node.js y Express para la creación de APIs RESTful, y un profundo dominio de HTML5, CSS3 y JavaScript para dar vida a cualquier diseño.',
};

export const projectsData = {
  title: 'Explora Mis Proyectos Recientes',
  projects: [
    {
      id: 'gym-tracker',
      name: 'Gym-Tracker',
      description:
        'Una aplicación web full-stack diseñada para que los usuarios puedan registrar y visualizar su progreso en el gimnasio. Permite crear rutinas, añadir ejercicios y hacer un seguimiento detallado de las métricas de entrenamiento a lo largo del tiempo.',
      features: [
        'Autenticación de usuarios y gestión de perfiles.',
        'Creación, lectura, actualización y borrado (CRUD) de rutinas y ejercicios.',
        'Visualización de datos históricos para el seguimiento del progreso.',
        'API RESTful robusta para una comunicación fluida entre el cliente y el servidor.',
      ],
      technologies: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB', 'CSS'],
      demoUrl: '#',
      githubUrl: '#',
      image: PlaceHolderImages.find((img) => img.id === 'project-gym-tracker') as ImagePlaceholder,
    },
    {
      id: 'taski',
      name: 'Taski - Gestor de Tareas',
      description:
        'Una intuitiva aplicación de gestión de tareas que ayuda a los usuarios a organizar su día a día. Taski se enfoca en una interfaz de usuario limpia y minimalista para una máxima productividad, permitiendo añadir, editar, completar y eliminar tareas de forma sencilla.',
      features: [
        'Interfaz de usuario interactiva y fácil de usar construida con React.',
        'Gestión de estado eficiente para una experiencia de usuario fluida.',
        'Diseño completamente responsivo, adaptado para dispositivos móviles y de escritorio.',
        'Persistencia de datos utilizando el almacenamiento local del navegador.',
      ],
      technologies: ['React', 'JavaScript', 'HTML5', 'CSS'],
      demoUrl: '#',
      githubUrl: 'https://github.com/Heereh/Taski',
      image: PlaceHolderImages.find((img) => img.id === 'project-taski') as ImagePlaceholder,
    },
    {
      id: 'react-store',
      name: 'React Store',
      description:
        'El frontend de un e-commerce moderno, que simula la experiencia de compra en una tienda online. El proyecto demuestra la habilidad para consumir datos de una API externa, gestionar un carrito de compras y presentar productos de manera atractiva.',
      features: [
        'Renderizado de productos a partir de una API externa.',
        'Funcionalidad completa de carrito de compras (añadir, eliminar, ver total).',
        'Componentes reutilizables para productos y categorías.',
        'Navegación fluida y una estructura de componentes bien organizada.',
      ],
      technologies: ['React', 'JavaScript', 'CSS', 'HTML5'],
      demoUrl: '#',
      githubUrl: '#',
      image: PlaceHolderImages.find((img) => img.id === 'project-react-store') as ImagePlaceholder,
    },
  ],
};

export const skillsData = {
  title: 'Tecnologías que Domino',
  categories: [
    {
      name: 'Lenguajes',
      skills: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
    },
    {
      name: 'Frontend',
      skills: ['React', 'Redux', 'Tailwind', 'Responsive Design'],
    },
    {
      name: 'Backend',
      skills: ['Node.js', 'Express'],
    },
    {
      name: 'Herramientas y Otros',
      skills: ['Git', 'GitHub', 'npm', 'REST APIs', 'MongoDB'],
    },
  ],
};

export const contactData = {
  title: 'Construyamos Algo Juntos',
  body: 'Actualmente estoy en búsqueda de mi primera oportunidad como Desarrollador Frontend. Si mi perfil y mis proyectos te han resultado interesantes, o si tienes alguna pregunta, no dudes en contactarme. ¡Estoy listo para aportar valor y seguir creciendo profesionalmente!',
  email: 'nahuel.arevalo@hotmail.com.ar',
  linkedin: 'https://www.linkedin.com/in/heereh',
  github: 'https://github.com/Heereh',
  cta: '¡Envíame un mensaje!',
};
