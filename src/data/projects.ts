export interface ProjectMedia {
  type: 'image' | 'video';
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'frontend' | 'fullstack' | 'research';
  tags: string[];
  year: number;
  overview: string;
  role: string;
  stack: string[];
  media: ProjectMedia[];
  code: {
    label: string;
    language: string;
    snippet: string;
  };
  results: string[];
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    id: 'battle-ship',
    title: 'Battle-Ship',
    tagline: 'Proyecto de batalla naval desarrollado en Java con comunicación en red.',
    category: 'fullstack',
    tags: ['Java', 'Sockets', 'Cliente-Servidor', 'Juego'],
    year: 2026,
    overview:
      'Repositorio público de una implementación del clásico juego Battleship escrita en Java. El proyecto usa sockets para conectar una arquitectura cliente-servidor y ubicar la lógica del juego en una estructura de red básica.',
    role: 'Desarrollo de lógica de juego, comunicación entre cliente y servidor y primera versión del flujo del tablero.',
    stack: ['Java', 'Sockets', 'Java SE', 'Arquitectura cliente-servidor'],
    media: [
      { type: 'image', src: '/media/battle-ship.svg', alt: 'Battle Ship' },
    ],
    code: {
      label: 'Arquitectura de conexión del juego',
      language: 'java',
      snippet: `public class Server {
  public static void main(String[] args) throws Exception {
    ServerSocket server = new ServerSocket(8080);
    Socket client = server.accept();
    BufferedReader in = new BufferedReader(new InputStreamReader(client.getInputStream()));
    PrintWriter out = new PrintWriter(client.getOutputStream(), true);

    out.println("Battle-Ship online");
  }
}`,
    },
    results: [
      'Implementación de flujo de juego clásico con partidas en red.',
      'Arquitectura simple cliente-servidor usando sockets en Java.',
      'Proyecto orientado a práctica de programación concurrente y comunicaciones de red.',
    ],
    links: [{ label: 'Repositorio', href: 'https://github.com/AngeloCastellanii/Battle-Ship' }],
  },
  {
    id: 'agenda-contactos-frameworks',
    title: 'Agenda de Contactos (React)',
    tagline: 'Agenda de contactos construida con React + Vite para CRUD, autenticación y UI adaptable.',
    category: 'frontend',
    tags: ['React', 'Vite', 'JavaScript', 'CRUD', 'LocalStorage'],
    year: 2026,
    overview:
      'Aplicación de agenda de contactos hecha con React y Vite. El README del repositorio indica que cubre CRUD de contactos, login con credenciales de prueba, múltiples variantes de tarjetas y persistencia en localStorage.',
    role: 'Desarrollo del frontend completo, experiencia de login, contactos, formulario y variantes de diseño.',
    stack: ['React', 'Vite', 'JavaScript', 'CSS', 'localStorage'],
    media: [
      { type: 'image', src: '/Captura de pantalla 2026-08-09 193822.png', alt: 'Dashboard de contactos' },
      { type: 'video', src: '/Video Project 1.mp4', alt: 'Demo de agenda de contactos' },
    ],
    code: {
      label: 'Patrón de manejo del CRUD de contactos',
      language: 'jsx',
      snippet: `export function ContactsProvider({ children }) {
  const [contacts, setContacts] = useState(() => {
    const stored = localStorage.getItem('contacts');
    return stored ? JSON.parse(stored) : [];
  });

  const addContact = (contact) => {
    setContacts((current) => [...current, contact]);
  };

  return <ContactsContext.Provider value={{ contacts, addContact }}>{children}</ContactsContext.Provider>;
}`,
    },
    results: [
      'Aplicación con CRUD de contactos y autenticación de usuario.',
      'Soporta varias presentaciones visuales de tarjetas para una interfaz adaptable.',
      'Persistencia local en navegador mediante localStorage y usuarios de prueba configurados en el README.',
    ],
    links: [{ label: 'Repositorio', href: 'https://github.com/Esteban-2610/Agenda_contactos_frameworks' }],
  },
];
