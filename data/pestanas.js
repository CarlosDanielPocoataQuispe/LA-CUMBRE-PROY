// PESTAÑAS DEL SITIO. Para agregar o quitar una pestaña o sub-pestaña, edita esta lista.
// vista = nombre del diseño dentro de views/disenos (sin .ejs).
const guia = (id, nombre, ruta, titulo, intro, subs, ctas) => ({ id, modo: 'guia', nombre, ruta, titulo, intro, subs, ctas, shell: true });
const emp = (id, nombre, ruta, titulo, intro, subs, ctas) => ({ id, modo: 'empresa', nombre, ruta, titulo, intro, subs, ctas, shell: true });
const pestanas = [
  emp('inicio', 'Inicio', '/', 'Bienvenido a La Cumbre', 'Conoce por qué trabajar con nuestro taller de estaño.',
    [{ id: 'bienvenida', nombre: 'Por qué La Cumbre', vista: 'diseno1', desc: 'Lo que nos distingue: trabajo a mano, pedidos por mayor y envíos internacionales.' }],
    [{ t: 'Ver el catálogo y comprar', href: '/tienda' }, { t: 'Cómo se hizo este sistema', href: '/guia' }]),
  emp('productos', 'Productos', '/productos', 'Nuestros productos', 'Platos, bandejas, cálices, candelabros y más. Elige una vista para recorrer la oferta.',
    [{ id: 'especialidades', nombre: 'Especialidades', vista: 'diseno2', desc: 'Las piezas de la casa, agrupadas por tipo.' }, { id: 'destacados', nombre: 'Destacados', vista: 'diseno4', desc: 'Las piezas más pedidas, con su precio.' }, { id: 'coleccion', nombre: 'Colección', vista: 'diseno5', desc: 'Recorre la colección pieza por pieza y arma tu pedido.' }],
    [{ t: 'Ir a la tienda para comprar', href: '/tienda' }]),
  emp('taller', 'El taller', '/taller', 'El taller y el estaño', 'Cómo trabajamos el metal y cómo hacer un pedido rápido.',
    [{ id: 'estano', nombre: 'El estaño', vista: 'diseno6', desc: 'Los metales y acabados con los que trabajamos.' }, { id: 'pedido', nombre: 'Pedido rápido', vista: 'diseno7', desc: 'Elige piezas y cantidades para un pedido por mayor.' }],
    [{ t: 'Hacer un pedido en la tienda', href: '/tienda' }]),
  emp('nosotros', 'Nosotros', '/nosotros', 'Quiénes somos', 'La historia del taller y por qué puedes confiar en nosotros.',
    [{ id: 'historia', nombre: 'Historia', vista: 'diseno3', desc: 'Una microempresa artesanal de Villa Fátima, La Paz.' }, { id: 'confianza', nombre: 'Confianza', vista: 'confianza', desc: 'Atención 24 horas, entregas por pagar y envíos a 4 países.' }],
    [{ t: 'Ir a la tienda', href: '/tienda' }]),
  { id: 'tienda', modo: 'empresa', nombre: 'Tienda', ruta: '/tienda' },
  guia('g-inicio', 'Inicio', '/guia', 'Guía: cómo se hace un sistema', 'Empieza aquí: el recorrido general y el paso a paso para crear un sistema como el de La Cumbre.',
    [{ id: 'portal', nombre: 'Portal de la guía', vista: 'guia1', desc: 'Elige tu perfil y mira el mapa de la guía.' }, { id: 'pasos', nombre: 'Paso a paso', vista: 'guia8', desc: 'Siete pasos para crear un sistema, de la entrevista a la publicación.' }, { id: 'fases', nombre: 'Fases del desarrollo', vista: 'guia6', desc: 'Cómo avanza un proyecto por fases e iteraciones.' }],
    [{ t: 'Siguiente: Informe del proyecto', href: '/guia/informe' }]),
  guia('g-informe', 'Informe', '/guia/informe', 'Informe del proyecto', 'El documento completo del proyecto: generalidades, antecedentes, árbol de problemas, objetivos, planificación, análisis estructurado y orientado a objetos.',
    [{ id: 'informe', nombre: 'Informe del proyecto', vista: 'guia10', desc: 'Sistema de gestión de metales y envíos de La Cumbre. Usa el menú de arriba para ir a cada sección.' }],
    [{ t: 'Abrir a pantalla completa', href: '/p/guia10' }, { t: 'Siguiente: Marco teórico', href: '/guia/marco' }]),
  guia('g-marco', 'Marco teórico', '/guia/marco', 'Marco teórico', 'Los conceptos que necesitas antes de analizar un sistema. Toca cada tarjeta para leer más.',
    [{ id: 'conceptos', nombre: 'Conceptos base', vista: 'guia4', desc: 'Datos, organización, análisis y diseño, enfoques y ciclo de vida, aplicados al caso La Cumbre.' }],
    [{ t: 'Siguiente: Análisis estructurado', href: '/guia/estructurado' }]),
  guia('g-estructurado', 'Análisis estructurado', '/guia/estructurado', 'Análisis estructurado', 'El modelo esencial: primero el entorno del sistema (propósitos, contexto y acontecimientos) y luego su comportamiento (DFD, procesos, datos y entidad-relación).',
    [{ id: 'modelo', nombre: 'Modelo esencial', vista: 'guia5', desc: 'Declaración de propósitos, contexto, acontecimientos, flujo de datos, entidad-relación y diccionario. Toca cada hexágono para ver el detalle.' }, { id: 'ruta', nombre: 'Diagramas con ejemplo', vista: 'guia3', desc: 'DFD (contexto, nivel 1 y 2), entidad-relación y clases: toca "Ver diagrama" para abrir el diagrama real de La Cumbre.' }],
    [{ t: 'Siguiente: Orientado a objetos', href: '/guia/objetos' }]),
  guia('g-objetos', 'Orientado a objetos', '/guia/objetos', 'Orientado a objetos con UML', 'Casos de uso, clases, secuencia y estados: elige un diagrama para verlo animado.',
    [{ id: 'uml', nombre: 'Diagramas UML', vista: 'guia7', desc: 'Selecciona un diagrama de La Cumbre en la parte inferior.' }],
    [{ t: 'Siguiente: Videos', href: '/guia/videos' }]),
  { id: 'g-videos', modo: 'guia', nombre: 'Videos', ruta: '/guia/videos' },
  guia('g-admin', 'Administrador', '/guia/administrador', 'El sistema visto por el administrador', 'Así se ve el panel que usa el dueño del taller para seguir pedidos, ventas, compras y producción.',
    [{ id: 'panel', nombre: 'Panel del administrador', vista: 'guia2', desc: 'Resumen del día y accesos del administrador.' }],
    [{ t: 'Ingresar como administrador', href: '/login' }]),
];
const antiguas = { '/especialidades': '/productos#especialidades', '/destacados': '/productos#destacados', '/coleccion': '/productos#coleccion', '/beneficios': '/taller#estano', '/confianza': '/nosotros#confianza', '/guia/marco-teorico': '/guia/marco', '/guia/modelo-esencial': '/guia/estructurado#modelo', '/guia/proceso': '/guia#fases', '/guia/ruta': '/guia/estructurado#ruta', '/guia/uml': '/guia/objetos', '/guia/pasos': '/guia#pasos', '/guia/equipo': '/guia/videos', '/guia/admin': '/guia/administrador' };
module.exports = { pestanas, antiguas };
