export const stats = [
  { number: "30+", label: "Años de experiencia" },
  { number: "200+", label: "Proyectos" },
  { number: "9", label: "Países" },
];

export const awards = [
  {
    name: "Premio SOL 2024 — Innovación Tecnológica",
    detail: "CAMTUR · Cámara Uruguaya de Turismo",
    status: "won" as const,
  },
  {
    name: "Smart Challenge BID — Camino de los Jesuitas",
    detail: "Banco Interamericano de Desarrollo",
    status: "won" as const,
  },
  {
    name: "Premio FIDI 2025 — Oficina Inteligente de Turismo",
    detail: "Montevideo · Foro Iberoamericano DTI",
    status: "won" as const,
  },
  {
    name: "Tripadvisor Travelers' Choice 2023",
    detail: "Castillo Pittamiglio Las Flores",
    status: "won" as const,
  },
  {
    name: "AMT Smart Destination Awards — FITUR 2026",
    detail: "Descubrí Montevideo Plus · Madrid",
    status: "finalist" as const,
  },
  {
    name: "Premio FIDI Tecnología",
    detail: "DestinoPLUS · Rio de Janeiro, 2026",
    status: "finalist" as const,
  },
  {
    name: "Premio FIDI Patrimonio",
    detail: "Museo Piedra Preciosa · Rio de Janeiro, 2026",
    status: "finalist" as const,
  },
  {
    name: "Premio FIDI Inclusión",
    detail: "Raíces App Autismo · Rio de Janeiro, 2026",
    status: "finalist" as const,
  },
  {
    name: "Premio FIDI Innovación",
    detail: "Turismo Religioso MVD 360 · Rio de Janeiro, 2026",
    status: "finalist" as const,
  },
];

export const areas = [
  {
    title: "Proyectos Llave en Mano",
    description:
      "Diseñamos e implementamos proyectos museológicos y museográficos completos: desde la idea inicial hasta la inauguración, integrando contenido, diseño, tecnología y gestión.",
    image: "/images/proyectos-llave-en-mano-1.jpg",
    tags: ["Museología", "Museografía", "Gestión integral"],
  },
  {
    title: "Arquitectura Transmedia",
    description:
      "El espacio físico no es solo un contenedor, es un medio para emocionar. Integramos desde la génesis del diseño arquitectónico el relato, la experiencia del visitante y las tecnologías emergentes.",
    image: "/images/arquitectura-transmedia.jpg",
    tags: [
      "Arquitectura narrativa",
      "Centros de interpretación",
      "Turismo inteligente",
      "Paisajismo cultural",
    ],
  },
  {
    title: "Súbito Inmersiva",
    description:
      "Producción audiovisual de Realidad Extendida (XR) aplicada a cultura y turismo. Poseemos la única cámara 360°/3D de Uruguay y combinamos tecnología con storytelling para conectar emocionalmente.",
    image: "/images/subito-inmersiva.jpg",
    tags: ["Video 360°", "Realidad Virtual", "Realidad Aumentada", "Narrativa transmedia"],
  },
  {
    title: "Next Smart Solutions",
    description:
      "Motor tecnológico para convertir territorios en Destinos Turísticos Inteligentes (DTI). Nuestra suite cubre entre el 60% y 70% de los indicadores exigidos por certificaciones como SEGITTUR.",
    image: "/images/next-ssmart-solutions.png",
    tags: ["DTI Insight", "DestinoPLUS", "DestinosPass", "CRM Smart", "TurboxGo"],
  },
  {
    title: "Fundación Patrimonio Público Cultura",
    description:
      "Brazo institucional para crear modelos sostenibles alrededor de bienes culturales. Gestionamos espacios como los Castillos Pittamiglio y el Arboretum Lussich, combinando conservación con innovación.",
    image: "/images/fundacion.jpg",
    tags: ["Gestión patrimonial", "Educación", "Digitalización", "Promoción cultural"],
  },
];

export const dtiProducts = [
  {
    name: "DTI Insight",
    badge: "B2G · Diagnóstico",
    desc: "Plataforma de autodiagnóstico que gestiona 155 indicadores DTI, calcula el nivel de madurez del destino e identifica brechas con recetas de acción automatizadas.",
    icon: "/images/dti.svg",
  },
  {
    name: "DestinoPLUS",
    badge: "B2C · IA Empática",
    desc: "Itinerarios vivos con un asistente de IA que adapta la experiencia en tiempo real según clima, horarios, eventualidades y estado de ánimo del viajero.",
    icon: "/images/destino-plus.svg",
    href: "https://destinoplus.com/",
  },
  {
    name: "DestinosPass",
    badge: "Gamificación",
    desc: "Tarjeta digital de beneficios que transforma al visitante en protagonista mediante retos y puntos, brindando métricas clave a los gestores del destino.",
    icon: "/images/destinos-pass.svg",
    href: "https://montevideopass.uy/es",
  },
  {
    name: "CRM Smart",
    badge: "Marketing",
    desc: "El cerebro analítico del destino: centraliza perfiles de visitantes, automatiza campañas multicanal y coordina proveedores locales con datos reales.",
    icon: "/images/crm.svg",
  },
  {
    name: "TurboxGo",
    badge: "MiPymes",
    desc: "Todo en uno para digitalizar emprendedores turísticos: web con IA, gestor de reservas, pasarela de pago y chatbot inteligente para WhatsApp e Instagram.",
    icon: "/images/turbox.svg",
  },
  {
    name: "Circuitos Aumentados",
    badge: "WebAR · Sin app",
    desc: "Rutas autoguiadas geolocalizadas con WebAR, video 360°, audio binaural y objetos parlantes. Sin descargas, con gamificación integrada.",
    icon: "/images/story-telling.svg",
  },
];

export const projects = [
  {
    location: "Artigas, Uruguay",
    name: "Museo de la Piedra Preciosa",
    type: "Museo temático",
    images: [
      { src: "/images/museos/01-museo-de-la-piedra-preciosa/artigas-01.jpg", alt: "Fachada museo" },
      { src: "/images/museos/01-museo-de-la-piedra-preciosa/artigas-02.jpg", alt: "Ventanales infográficos" },
      { src: "/images/museos/01-museo-de-la-piedra-preciosa/artigas-03.jpg", alt: "Mesa interactiva" },
      { src: "/images/museos/01-museo-de-la-piedra-preciosa/artigas-04.jpg", alt: "Estaciones procesos extractivos" },
      { src: "/images/museos/01-museo-de-la-piedra-preciosa/artigas-05.jpg", alt: "Panel minería en túneles" },
      { src: "/images/museos/01-museo-de-la-piedra-preciosa/artigas-06.jpg", alt: "Vitrina minerales interactiva" },
      { src: "/images/museos/01-museo-de-la-piedra-preciosa/artigas-07.jpg", alt: "Sala minerales y proyecciones" },
      { src: "/images/museos/01-museo-de-la-piedra-preciosa/artigas-08.jpg", alt: "Pantalla ametista" },
      { src: "/images/museos/01-museo-de-la-piedra-preciosa/artigas-09.jpg", alt: "Mesa mapa interactivo" },
      { src: "/images/museos/01-museo-de-la-piedra-preciosa/artigas-10.jpg", alt: "Sala realidad virtual" },
      { src: "/images/museos/01-museo-de-la-piedra-preciosa/artigas-11.jpg", alt: "Detalle gafas VR" },
      { src: "/images/museos/01-museo-de-la-piedra-preciosa/artigas-12.jpg", alt: "Visitante con VR" },
    ],
  },
  {
    location: "Milán, Italia",
    name: "Pabellón de Uruguay — Expo Universal",
    type: "Pabellón de exposición internacional",
    images: [
      { src: "/images/museos/02-fotos-milan/milan-01.jpg", alt: "Pabellón Uruguay exterior" },
      { src: "/images/museos/02-fotos-milan/milan-02.jpg", alt: "Detalle fachada" },
      { src: "/images/museos/02-fotos-milan/milan-03.jpg", alt: "Exterior interactivo" },
      { src: "/images/museos/02-fotos-milan/milan-04.jpg", alt: "Rampa interior" },
      { src: "/images/museos/02-fotos-milan/milan-05.jpg", alt: "Pasillo interior" },
      { src: "/images/museos/02-fotos-milan/milan-06.jpg", alt: "Sala audiovisual" },
      { src: "/images/museos/02-fotos-milan/milan-07.jpg", alt: "Sala proyección" },
      { src: "/images/museos/02-fotos-milan/milan-08.jpg", alt: "Pantallas robóticas" },
      { src: "/images/museos/02-fotos-milan/milan-09.jpg", alt: "Muro tipográfico" },
    ],
  },
  {
    location: "Montevideo, Uruguay",
    name: "Sala Multimedia Museo del Fútbol",
    type: "Espacio inmersivo multimedia",
    images: [
      { src: "/images/museos/03-museo-del-futbol/futbol-01.jpg", alt: "Pantalla robótica Uruguay 3030" },
      { src: "/images/museos/03-museo-del-futbol/futbol-02.jpg", alt: "Sala principal y trofeos" },
      { src: "/images/museos/03-museo-del-futbol/futbol-03.jpg", alt: "Vista general museo" },
      { src: "/images/museos/03-museo-del-futbol/futbol-04.jpg", alt: "Copa América interactiva" },
      { src: "/images/museos/03-museo-del-futbol/futbol-05.jpg", alt: "Sala con estatua y pantallas" },
      { src: "/images/museos/03-museo-del-futbol/futbol-06.jpg", alt: "Trofeo y pantallas robóticas" },
    ],
  },
  {
    location: "Madrid, España",
    name: "Museo de los Orígenes",
    type: "Museo arqueológico",
    images: [
      { src: "/images/museos/04-museo-origenes/origenes-01.jpg", alt: "Fachada museo" },
      { src: "/images/museos/04-museo-origenes/origenes-02.jpg", alt: "Sala paleontología" },
      { src: "/images/museos/04-museo-origenes/origenes-03.jpg", alt: "Pantalla interactiva fauna" },
      { src: "/images/museos/04-museo-origenes/origenes-04.jpg", alt: "Sala vitrinas y pantallas" },
      { src: "/images/museos/04-museo-origenes/origenes-05.jpg", alt: "Vitrinas y claustro" },
      { src: "/images/museos/04-museo-origenes/origenes-06.jpg", alt: "Fósiles y pantallas" },
      { src: "/images/museos/04-museo-origenes/origenes-07.jpg", alt: "Cerámica islámica" },
      { src: "/images/museos/04-museo-origenes/origenes-08.jpg", alt: "Cráneo mamut y video" },
      { src: "/images/museos/04-museo-origenes/origenes-09.jpg", alt: "Proyección Madrid medieval" },
      { src: "/images/museos/04-museo-origenes/origenes-10.png", alt: "Sala entrando en la historia" },
      { src: "/images/museos/04-museo-origenes/origenes-11.png", alt: "Mosaico romano y proyección" },
      { src: "/images/museos/04-museo-origenes/origenes-12.jpg", alt: "Sala fósiles iluminación" },
      { src: "/images/museos/04-museo-origenes/origenes-13.jpg", alt: "Visitantes y proyecciones" },
      { src: "/images/museos/04-museo-origenes/origenes-14.jpg", alt: "Vista general mosaicos" },
    ],
  },
  {
    location: "Tacuarembó, Uruguay",
    name: "Museo Carlos Gardel",
    type: "Museo biográfico",
    images: [
      { src: "/images/museos/05-museo-carlos-gardel/gardel-01.jpg", alt: "Timeline y proyección Le Eden" },
      { src: "/images/museos/05-museo-carlos-gardel/gardel-02.jpg", alt: "Teléfono antiguo y proyección" },
      { src: "/images/museos/05-museo-carlos-gardel/gardel-03.jpg", alt: "Pantalla Los Amigos de Gardel" },
      { src: "/images/museos/05-museo-carlos-gardel/gardel-04.jpg", alt: "Tocadiscos interactivo" },
      { src: "/images/museos/05-museo-carlos-gardel/gardel-05.jpg", alt: "Silueta Gardel y vitrina" },
      { src: "/images/museos/05-museo-carlos-gardel/gardel-06.jpg", alt: "Sala documentos y proyección" },
      { src: "/images/museos/05-museo-carlos-gardel/gardel-07.jpg", alt: "Interactivo documentos históricos" },
      { src: "/images/museos/05-museo-carlos-gardel/gardel-08.jpg", alt: "Pantallas cine y caricaturas" },
    ],
  },
  {
    location: "Montevideo, Uruguay",
    name: "Casa Natal de Artigas",
    type: "Sitio histórico",
    images: [
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-01.jpg", alt: "Fachada exterior con banderas" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-02.jpg", alt: "Sala proyección y visitantes" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-03.jpg", alt: "Sala visitantes y mesa interactiva" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-04.jpg", alt: "Detalle mesa mapa Montevideo" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-05.jpg", alt: "Pantalla Casa Natal de Artigas" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-06.jpg", alt: "Cuadro casa natal retroiluminado" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-07.jpg", alt: "Sala proyección y vitrinas" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-08.jpg", alt: "Piso de vidrio ruinas y visitantes" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-09.jpg", alt: "Detalle piso vidrio arqueológico" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-10.jpg", alt: "Detalle mesa mapa Estado Oriental" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-11.jpg", alt: "Vitrina Bar del Triunfo" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-12-.jpg", alt: "Vitrina elementos domésticos" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-13.jpg", alt: "Pantalla interactiva arqueología" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-14.jpg", alt: "Panel táctil Construir" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-15.jpg", alt: "Visitante con celular QR" },
      { src: "/images/museos/06-solar-de-artigas/solar-de-artigas-16.jpg", alt: "Proyección Artigas fundador" },
    ],
  },
  {
    location: "Salto, Uruguay",
    name: "Museo Horacio Quiroga",
    type: "Museo literario",
    images: [
      { src: "/images/museos/07-museo-quiroga/quiroga-01.jpg", alt: "Recepción vitrina Quiroga" },
      { src: "/images/museos/07-museo-quiroga/quiroga-02.jpg", alt: "Sala proyección manuscritos" },
      { src: "/images/museos/07-museo-quiroga/quiroga-03.jpg", alt: "Bicicleta y proyección Salto" },
      { src: "/images/museos/07-museo-quiroga/quiroga-04.jpg", alt: "Lámpara de manuscritos" },
      { src: "/images/museos/07-museo-quiroga/quiroga-05.jpg", alt: "Vitrina libros y proyección" },
      { src: "/images/museos/07-museo-quiroga/quiroga-06.jpg", alt: "Bicicleta y objetos personales" },
      { src: "/images/museos/07-museo-quiroga/quiroga-07.jpg", alt: "Selva escenográfica iluminada" },
      { src: "/images/museos/07-museo-quiroga/quiroga-08.jpg", alt: "Sala espejos y proyección" },
      { src: "/images/museos/07-museo-quiroga/quiroga-09.jpg", alt: "Interior caleidoscopio inmersivo" },
      { src: "/images/museos/07-museo-quiroga/quiroga-10.jpg", alt: "Sala infantil cuentos animados" },
      { src: "/images/museos/07-museo-quiroga/quiroga-11.jpg", alt: "Entrada y panel biográfico" },
      { src: "/images/museos/07-museo-quiroga/quiroga-12.jpg", alt: "Sala busto y proyección" },
    ],
  },
  {
    location: "Río Negro, Uruguay",
    name: "Centro Visitantes Fray Bentos — Patrimonio Mundial",
    type: "Centro de interpretación – UNESCO",
    images: [
      { src: "/images/museos/08-fray-bentos/fray-bentos-01.jpg", alt: "Edificio centro visitantes" },
      { src: "/images/museos/08-fray-bentos/fray-bentos-02.jpg", alt: "Sala principal exposición" },
      { src: "/images/museos/08-fray-bentos/fray-bentos-03.jpg", alt: "Timeline interactiva" },
      { src: "/images/museos/08-fray-bentos/fray-bentos-04.jpg", alt: "Sala con maqueta y VR" },
      { src: "/images/museos/08-fray-bentos/fray-bentos-05.jpg", alt: "Pantalla 1956 marcha" },
      { src: "/images/museos/08-fray-bentos/fray-bentos-06.jpg", alt: "Panel UNESCO patrimonio" },
      { src: "/images/museos/08-fray-bentos/fray-bentos-07.jpg", alt: "Sala inmersiva 360" },
      { src: "/images/museos/08-fray-bentos/fray-bentos-08.jpg", alt: "Maqueta interactiva planta" },
    ],
  },
  {
    location: "Montevideo – Maldonado, Uruguay",
    name: "Museo Castillo Pittamiglio",
    type: "Museo patrimonial",
    images: [
      { src: "/images/museos/09-castillos-pittamiglio/pittamiglio-01.jpg", alt: "Castillo Pittamiglio" },
      { src: "/images/museos/09-castillos-pittamiglio/pittamiglio-02.jpg", alt: "Detalle arquitectónico" },
      { src: "/images/museos/09-castillos-pittamiglio/pittamiglio-03.jpg", alt: "Interior museo" },
      { src: "/images/museos/09-castillos-pittamiglio/pittamiglio-04.jpeg", alt: "Sala exposición" },
      { src: "/images/museos/09-castillos-pittamiglio/pittamiglio-05.jpeg", alt: "Vista general" },
      { src: "/images/museos/09-castillos-pittamiglio/pittamiglio-06.jpeg", alt: "Detalle vitrina" },
    ],
  },
  {
    location: "Buenos Aires, Argentina",
    name: "Exposición Piazzolla — Centro Cultural Kirchner",
    type: "Exposición temporal inmersiva",
    images: [
      { src: "/images/museos/10-piazzolla/piazzolla-01.jpg", alt: "Exposición Piazzolla" },
      { src: "/images/museos/10-piazzolla/piazzolla-02.jpg", alt: "Sala inmersiva" },
      { src: "/images/museos/10-piazzolla/piazzolla-03.jpg", alt: "Detalle exposición" },
      { src: "/images/museos/10-piazzolla/piazzolla-04.jpg", alt: "Panel interactivo" },
      { src: "/images/museos/10-piazzolla/piazzolla-05.jpg", alt: "Vista general" },
      { src: "/images/museos/10-piazzolla/piazzolla-06.jpg", alt: "Sala audiovisual" },
    ],
  },
  {
    location: "Maldonado, Uruguay",
    name: "Museo Arboretum Lussich",
    type: "Museo y patrimonio natural",
    images: [
      { src: "/images/museos/11-lussich/lussich-01.jpg", alt: "Arboretum Lussich" },
      { src: "/images/museos/11-lussich/lussich-02.jpg", alt: "Sendero natural" },
      { src: "/images/museos/11-lussich/lussich-03.jpg", alt: "Vista panorámica" },
      { src: "/images/museos/11-lussich/lussich-04.jpg", alt: "Museo natural" },
      { src: "/images/museos/11-lussich/lussich-05.jpg", alt: "Detalle flora" },
      { src: "/images/museos/11-lussich/lussich-006.jpg", alt: "Exterior museo" },
    ],
  },
  {
    location: "Madrid, España",
    name: "Museo de la Biblioteca Nacional",
    type: "Museo y patrimonio cultural",
    images: [
      { src: "/images/museos/12-biblioteca-nacional/bn-01.jpg", alt: "Biblioteca Nacional" },
      { src: "/images/museos/12-biblioteca-nacional/bn-02-.jpg", alt: "Sala lectura" },
      { src: "/images/museos/12-biblioteca-nacional/bn-03.jpg", alt: "Exposición permanente" },
      { src: "/images/museos/12-biblioteca-nacional/bn-05.jpg", alt: "Vitrinas históricas" },
      { src: "/images/museos/12-biblioteca-nacional/bn-06.jpg", alt: "Sala museo" },
      { src: "/images/museos/12-biblioteca-nacional/bn-07.jpg", alt: "Detalle exposición" },
    ],
  },
];

export const videos = [
  {
    href: "https://youtu.be/JtT9jT_OE1o",
    title: "Proyectos Seleccionados",
    desc: "Soluciones innovadoras de alto nivel — Vodafone, Expo Milán, Museo del Fútbol y más.",
  },
  {
    href: "https://youtu.be/Bv6bY1jNQco",
    title: "Proyectos Llave en Mano",
    desc: "Museos y centros de interpretación de mediano presupuesto en toda la región.",
  },
  {
    href: "https://youtu.be/EKYTxW4pxeg",
    title: "Súbito Inmersiva",
    desc: "Soluciones audiovisuales inmersivas: multiproyector, telas holográficas y más.",
  },
];
