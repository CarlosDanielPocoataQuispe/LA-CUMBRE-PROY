// VIDEOS DE LA GUÍA — Sistema Web La Cumbre
// Ordenados lógicamente: Análisis Estructurado -> Datos -> Orientado a Objetos -> Comportamiento.
// Para agregar los videos 7 y 8 (Casos de uso y Arquitectura MVC/Despliegue),
// copia uno de los bloques y pégalo al final con su ID de YouTube.

module.exports = [
  {
    titulo: 'Diagrama de contexto (Nivel 0)',
    integrante: 'Mamani Morales Ivar Mijail',
    descripcion: 'Vista general del sistema web como una única unidad y su intercambio de información con clientes, administradores y proveedores.',
    categoria: 'Estructurado',
    fecha: 'Nivel 0',
    duracion: '03:15',
    esNuevo: false,
    etiquetas: ['DFD', 'Alcance'],
    reacciones: { fire: 14, clap: 11, mind: 5 },
    youtube: 'P3J2AUSl2nQ'
  },
  {
    titulo: 'Diagrama de flujo de datos (Nivel 1)',
    integrante: 'Pocoata Quispe Carlos Daniel',
    descripcion: 'Desglose de los procesos internos principales de La Cumbre, sus almacenes de datos y el recorrido de cada flujo operativo.',
    categoria: 'Estructurado',
    fecha: 'Nivel 1',
    duracion: '03:40',
    esNuevo: true,
    etiquetas: ['Procesos', 'Almacenes'],
    reacciones: { fire: 19, clap: 15, mind: 8 },
    youtube: 'BUGKMdPZhaA'
  },
  {
    titulo: 'Modelo Entidad-Relación (MER)',
    integrante: 'Pocoata Quispe Carlos Daniel',
    descripcion: 'Estructura relacional de la base de datos en PostgreSQL: entidades, llaves primarias, foráneas y cardinalidades.',
    categoria: 'Datos',
    fecha: 'Base de datos',
    duracion: '04:05',
    esNuevo: true,
    etiquetas: ['PostgreSQL', 'Tablas'],
    reacciones: { fire: 22, clap: 17, mind: 10 },
    youtube: 'sowXrtkptuw'
  },
  {
    titulo: 'Diagrama de clases (DC)',
    integrante: 'Mamani Morales Ivar Mijail',
    descripcion: 'Arquitectura estática orientada a objetos con las clases del dominio, sus atributos, métodos y relaciones.',
    categoria: 'Objetos',
    fecha: 'UML Estático',
    duracion: '03:30',
    esNuevo: false,
    etiquetas: ['UML', 'Clases'],
    reacciones: { fire: 16, clap: 12, mind: 6 },
    youtube: 'J8N_HztXty4'
  },
  {
    titulo: 'Diagrama de secuencia: compra desde el carrito',
    integrante: 'Pocoata Quispe Carlos Daniel',
    descripcion: 'Interacción cronológica paso a paso entre el cliente, el carrito, el controlador y la base de datos al confirmar un pedido.',
    categoria: 'Comportamiento',
    fecha: 'UML Dinámico',
    duracion: '03:50',
    esNuevo: true,
    etiquetas: ['Flujo', 'Carrito'],
    reacciones: { fire: 25, clap: 18, mind: 11 },
    youtube: 'Qneb_BRCJT0'
  },
  {
    titulo: 'Diagrama de estados del objeto Pedido',
    integrante: 'Pocoata Quispe Carlos Daniel',
    descripcion: 'Ciclo de vida completo de un pedido desde su creación hasta la entrega o cancelación, detallando eventos y transiciones.',
    categoria: 'Comportamiento',
    fecha: 'UML Dinámico',
    duracion: '03:20',
    esNuevo: true,
    etiquetas: ['Estados', 'Ciclo de vida'],
    reacciones: { fire: 20, clap: 14, mind: 9 },
    youtube: 'NhvqC0hVDOk'
  }
];