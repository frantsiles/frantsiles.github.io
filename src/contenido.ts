/**
 * Todo el texto de la página, en español e inglés. Las cifras salen del CV:
 * si cambia una, cámbiala en los dos idiomas. Después corre `npm run cv` para
 * que el CV en PDF (public/cv) diga lo mismo.
 */

export type Idioma = 'es' | 'en';

export const enlaces = {
  correo: 'mailto:frantsiles@gmail.com',
  correoTexto: 'frantsiles@gmail.com',
  linkedin: 'https://www.linkedin.com/in/franciscotorressiles/',
  github: 'https://github.com/frantsiles',
  kitDocs: 'https://frantsiles.github.io/react-ui-kit/',
  kitRepo: 'https://github.com/frantsiles/react-ui-kit',
  kitNpm: 'https://www.npmjs.com/package/@frantsiles/components',
  demo: 'https://frantsiles.github.io/react-ui-kit-demo/',
  efset: 'https://www.efset.org/cert/8RHUDu',
  demoRepo: 'https://github.com/frantsiles/react-ui-kit-demo',
  agente: 'https://github.com/frantsiles/open-agent-ia',
  repoPortafolio: 'https://github.com/frantsiles/frantsiles.github.io',
} as const;

export interface Metrica {
  valor: string;
  etiqueta: string;
  detalle: string;
  /** `id` del caso que la explica: la tarjeta enlaza a él. */
  caso?: string;
}

export interface Caso {
  id: string;
  titulo: string;
  cliente: string;
  contexto: string;
  hice: string[];
  resultado: string;
  /** Cifra que resume el resultado: se muestra arriba de la tarjeta. */
  cifra: { valor: string; texto: string };
  tecnologias: string[];
}

export interface ProyectoPropio {
  titulo: string;
  descripcion: string;
  puntos: string[];
  enlaces: { texto: string; href: string }[];
  tecnologias: string[];
}

export interface Rol {
  cargo: string;
  periodo: string;
  /** Año y mes de inicio para `<time>`. */
  desde: string;
  resumen: string;
  actual?: boolean;
}

export interface Puesto {
  empresa: string;
  periodo: string;
  desde: string;
  actual?: boolean;
  /** Uno o más roles en la empresa, del más reciente al más antiguo. */
  roles: Rol[];
}

export interface Noticia {
  proyecto: string;
  titular: string;
  medio: string;
  fecha: string;
  /** Fecha ISO para `<time>`. */
  iso: string;
  href: string;
  /** Qué dice la nota, en una línea, con la cifra principal. */
  dato: string;
  /** Mi relación con el proyecto, sin atribuirme lo que dice la nota. */
  rol: string;
}

export interface Oferta {
  titulo: string;
  texto: string;
  /** `id` de la sección o el caso que lo demuestra. */
  destino: string;
  destinoTexto: string;
}

export interface Principio {
  titulo: string;
  texto: string;
}

export interface GrupoStack {
  titulo: string;
  items: string[];
}

export interface Contenido {
  meta: { titulo: string; descripcion: string };
  ui: {
    saltar: string;
    navegacion: string;
    idioma: string;
    temaOscuro: string;
    temaClaro: string;
    nuevaPestana: string;
    loQueHice: string;
    resultado: string;
    miParte: string;
    verCaso: string;
  };
  nav: { id: string; texto: string }[];
  hero: {
    disponible: string;
    nombre: string;
    rol: string;
    resumen: string;
    ubicacion: string;
    contactar: string;
    verCasos: string;
  };
  metricas: Metrica[];
  ofrezco: { titulo: string; intro: string; items: Oferta[] };
  casos: { titulo: string; intro: string; items: Caso[] };
  propios: { titulo: string; intro: string; items: ProyectoPropio[] };
  experiencia: { titulo: string; intro: string; items: Puesto[] };
  noticias: { titulo: string; intro: string; leer: string; items: Noticia[] };
  comoTrabajo: { titulo: string; items: Principio[] };
  stack: { titulo: string; grupos: GrupoStack[] };
  formacion: {
    titulo: string;
    estudios: { titulo: string; lugar: string; periodo: string }[];
    certificacionesTitulo: string;
    certificaciones: string[];
    idiomasTitulo: string;
    idiomas: string;
    idiomasCertificado: string;
  };
  contacto: { titulo: string; texto: string; correo: string; linkedin: string; github: string; cv: string };
  pie: { sitio: string; hecho: string; kit: string; codigo: string; legal: string };
}

const es: Contenido = {
  meta: {
    titulo: 'Francisco Torres Siles · Tech Lead .NET y Azure',
    descripcion:
      'Tech Lead y arquitecto .NET / Azure con más de 15 años modernizando sistemas críticos de seguros, banca y sector público.',
  },
  ui: {
    saltar: 'Saltar al contenido',
    navegacion: 'Secciones',
    idioma: 'Idioma',
    temaOscuro: 'Usar tema oscuro',
    temaClaro: 'Usar tema claro',
    nuevaPestana: '(se abre en otra pestaña)',
    loQueHice: 'Lo que hice',
    resultado: 'Resultado',
    miParte: 'Mi parte',
    verCaso: 'Ver el caso',
  },
  // El menú completo se ve desde 1024 px (Header con collapseBelow="lg"); debajo, botón "Menú"
  nav: [
    { id: 'ofrezco', texto: 'Qué ofrezco' },
    { id: 'casos', texto: 'Casos' },
    { id: 'proyectos', texto: 'Proyectos' },
    { id: 'experiencia', texto: 'Experiencia' },
    { id: 'noticias', texto: 'Noticias' },
    { id: 'como-trabajo', texto: 'Cómo trabajo' },
    { id: 'contacto', texto: 'Contacto' },
  ],
  hero: {
    disponible: 'Remoto · trabajo con equipos en horario de EE. UU.',
    nombre: 'Francisco Torres Siles',
    rol: 'Tech Lead · Arquitecto .NET y Azure',
    resumen:
      'Soy el ingeniero al que llaman cuando producción se cae a las 3 a. m., y en quien confían para que no vuelva a pasar. Llevo más de 15 años construyendo y modernizando sistemas .NET críticos para seguros, banca y sector público en Costa Rica: sistemas de los que dependen millones de personas y miles de empresas cada mes. Lo que mejor hago es llevar sistemas legados que nadie se atreve a tocar a arquitecturas cloud-native en Azure, sin detener el negocio.',
    ubicacion: 'Cartago, Costa Rica',
    contactar: 'Hablemos',
    verCasos: 'Ver casos',
  },
  metricas: [
    { valor: '15+', etiqueta: 'años', detalle: 'en sistemas críticos de seguros, banca y sector público' },
    { valor: '15 min → 30 s', etiqueta: 'carga mensual de planillas', detalle: 'al reemplazar el pipeline WCF de RT Virtual (INS)', caso: 'rt-virtual' },
    { valor: '−90 %', etiqueta: 'incidentes de soporte', detalle: 'en los primeros meses tras migrar a .NET Core + React en Azure', caso: 'rt-virtual' },
    { valor: '0', etiqueta: 'intrusiones desde internet', detalle: 'en pruebas de caja negra y de estrés, incluso con IA buscando huecos', caso: 'seguridad-aks' },
  ],
  ofrezco: {
    titulo: 'Lo que ofrezco',
    intro: 'Cinco frentes en los que ya entregué resultados en producción, cada uno con su prueba.',
    items: [
      {
        titulo: 'Modernizar sistemas .NET críticos',
        texto: 'Llevo sistemas legados (WCF, WebForms) a .NET moderno, React y Azure por etapas, sin detener la operación.',
        destino: 'rt-virtual',
        destinoTexto: 'Ver el caso',
      },
      {
        titulo: 'Seguridad en AKS y DevSecOps',
        texto: 'Defensa en profundidad para plataformas en Kubernetes: borde con WAF, segmentación con NetworkPolicies, API Management y brechas frente a SOC 2 e ISO 27001.',
        destino: 'seguridad-aks',
        destinoTexto: 'Ver el caso',
      },
      {
        titulo: 'IA aplicada a la ingeniería',
        texto: 'Estándares, skills y agentes que duplican la capacidad del equipo, con CI/CD y revisión por niveles para que la calidad siga a la velocidad.',
        destino: 'ia',
        destinoTexto: 'Ver el caso',
      },
      {
        titulo: 'Arquitectura y liderazgo técnico',
        texto: 'Del levantamiento y el modelo de datos a producción, de la mano de negocio, el PO y el arquitecto general. Diseños técnicos, refinamiento y mentoría.',
        destino: 'marchamo',
        destinoTexto: 'Ver el caso',
      },
      {
        titulo: 'Trazabilidad con RFID',
        texto: 'Inventarios, movimientos y cadena de custodia: de bodegas y elecciones con lectores Zebra a plataformas en la nube.',
        destino: 'experiencia',
        destinoTexto: 'Ver la experiencia',
      },
    ],
  },
  casos: {
    titulo: 'Casos destacados',
    intro: 'Problemas reales, lo que hice y lo que cambió. Los clientes son públicos en mi perfil de LinkedIn.',
    items: [
      {
        id: 'rt-virtual',
        titulo: 'De 15 minutos a 30 segundos',
        cliente: 'RT Virtual · Instituto Nacional de Seguros (INS)',
        contexto:
          'El sistema que todo patrono en Costa Rica usa cada mes para reportar planillas y accidentes laborales, uno de los mayores canales de ingreso del INS. La carga mensual tardaba unos 15 minutos sobre un pipeline WCF.',
        hice: [
          'Reemplacé el pipeline WCF por una API .NET Core con idempotencia, reintentos y observabilidad completa.',
          'Lideré el re-platform: Azure App Services, BFF, DDD, React, GitHub Actions y Application Insights.',
        ],
        resultado:
          'La carga bajó a ~30 segundos y los incidentes de soporte cayeron ~90 %. Ese resultado arrancó el programa de modernización WCF/WebForms → .NET Core + React + Azure de todo el INS.',
        cifra: { valor: '15 min → 30 s', texto: 'por carga mensual de planillas' },
        tecnologias: ['.NET Core', 'React', 'Azure App Services', 'DDD', 'GitHub Actions', 'Application Insights'],
      },
      {
        id: 'marchamo',
        titulo: 'Marchamo Digital: una plataforma 24x7 con RFID',
        cliente: 'Instituto Nacional de Seguros (INS)',
        contexto:
          'Modernización del marchamo, el permiso anual de circulación de Costa Rica: una plataforma cloud-native que gestiona el ciclo de vida completo de los tags RFID de los vehículos, con trazabilidad, auditoría inmutable y operación 24x7.',
        hice: [
          'Estuve desde el levantamiento y el análisis hasta la arquitectura, hombro a hombro con el arquitecto general, que aceptaba o refinaba mis propuestas. Como tech lead llevé el refinamiento y los criterios de aceptación con el PO y el negocio del cliente.',
          'La solución partió de mis demos y proyectos previos (Web API, React y el UI kit del INS) y la construimos junto con bSide, Microsoft y GBM.',
          'Diseñé el modelo de datos: primero entidad-relación para SQL Managed Instance y, al pasar a Cosmos DB, el nuevo esquema de documentos y colecciones.',
          'Por mi experiencia previa en RFID, lideré la Cadena de Custodia Digital de los tags. Co-diseñé áreas núcleo (AKS + Dapr, API Management, Cosmos DB, Redis, Entra ID) y escribí más de 50 diseños técnicos: motor de reglas, idempotencia y máquina de estados del tag.',
          'Desarrollador principal del microservicio de estados transaccionales (.NET, Clean Architecture, CQRS, Polly, Redis).',
          'Construí desde cero la app Android empresarial (Kotlin, Jetpack Compose, Hilt, MVI, MSAL) que lee tags UHF con lectores Zebra RFD8500.',
          'Pruebas de carga con JMeter que encontraron el primer cuello de botella, monitor de salud de la plataforma, runbooks y postmortems sin culpables.',
        ],
        resultado:
          'Mi base de microservicio de referencia es hoy el estándar para los servicios nuevos del programa, y asesoré a otros equipos del INS en Azure y CI/CD.',
        cifra: { valor: '50+', texto: 'diseños técnicos, del modelo de datos al tag' },
        tecnologias: ['AKS', 'Dapr', 'Cosmos DB', 'API Management', 'Kotlin', 'Jetpack Compose', 'Zebra RFID'],
      },
      {
        id: 'seguridad-aks',
        titulo: 'Defensa en profundidad para un AKS en producción',
        cliente: 'Plataforma digital de cotización y emisión de una aseguradora',
        contexto:
          'Una plataforma de seguros en AKS con exposición pública de más: LoadBalancers públicos, Swagger y rutas internas alcanzables desde internet.',
        hice: [
          'Diseñé y desplegué 6 capas: Azure Front Door + WAF en bloqueo, App Gateway for Containers atado al borde, allow-list y rate limiting en NGINX, servicios solo internos y NetworkPolicies por servicio.',
          'Segmenté el clúster con 30 NetworkPolicies (entrada y salida) sin cortes de servicio, con ventanas de cambio y planes de rollback.',
          'Corregí hallazgos de seguridad web (HSTS, CSP con nonce, Permissions-Policy, frame-ancestors) y escribí un informe de brechas frente a SOC 2 e ISO/IEC 27001.',
          'Diseñé el paso a Azure API Management con un BFF .NET transparente: ningún consumidor tuvo que cambiar.',
          'Diseñé una política de acceso temporal para pruebas: el equipo o la IP de quien probaba quedaba habilitado solo por una ventana de tiempo definida y con reglas propias. Así se pudieron hacer pruebas de estrés reales sin abrir la plataforma.',
        ],
        resultado:
          'Ningún intento de acceso desde internet logró entrar: ni en pruebas de caja negra, ni en pruebas de estrés, ni con modelos de IA buscando huecos.',
        cifra: { valor: '0', texto: 'intrusiones desde internet' },
        tecnologias: ['AKS', 'Azure Front Door', 'WAF', 'NGINX', 'NetworkPolicies', 'API Management', 'DevSecOps'],
      },
      {
        id: 'ia',
        titulo: 'IA en el equipo: el doble de capacidad y un cuello de botella nuevo',
        cliente: 'Equipos de desarrollo en programas del INS y de una aseguradora',
        contexto:
          'Equipos grandes donde cada historia de usuario, diseño y revisión dependía de quién la hiciera. Faltaba un estándar que la IA pudiera seguir.',
        hice: [
          'Diseñé un ecosistema de GitHub Copilot con 18 skills y 9 agentes especializados que codifican los estándares del equipo, desde la plantilla de la historia hasta la revisión del PR.',
          'Construí una base de conocimiento que convierte los ítems del backlog en contexto estructurado para agentes y genera entregables técnicos, con trazabilidad historia → diseño → código.',
          'Hice de las pruebas automatizadas una puerta obligatoria de PR en 12 repos de microservicios (piloto: más de 4 500 pruebas en verde).',
          'Cuando la revisión y QA pasaron a ser el cuello de botella, reorganizamos el flujo por niveles con CI/CD y un agente de revisión: N1 automático (sigue el estándar, no trae secretos), N2 revisor con IA (hace lo que pide la historia, sin errores, con el enfoque acordado), N3 QA contra los criterios de aceptación, N4 negocio en el ambiente de QA y N5 preproducción y producción.',
        ],
        resultado:
          'Cada persona pasó de 3 a 5–6 tareas en el mismo tiempo presupuestado, y las historias crecieron de cambios puntuales a funcionalidades completas. Los errores de descuido, como una validación olvidada, prácticamente desaparecieron: los que quedan vienen de APIs externas, permisos o requisitos que cambian.',
        cifra: { valor: '3 → 5–6', texto: 'tareas por persona en el mismo tiempo' },
        tecnologias: ['GitHub Copilot', 'MCP', 'Semantic Kernel', 'Azure Pipelines'],
      },
    ],
  },
  propios: {
    titulo: 'Proyectos propios',
    intro: 'Código abierto que puedes revisar ahora mismo. Esta misma página está hecha con mi UI kit.',
    items: [
      {
        titulo: 'UI kit accesible @frantsiles',
        descripcion:
          'Sistema de diseño en React 19 con accesibilidad WCAG 2.2 AA, tres temas (claro, oscuro y alto contraste) y textos en español e inglés.',
        puntos: [
          'Monorepo Nx + pnpm con tres paquetes publicados en npm: tokens, íconos y componentes.',
          'Decisiones documentadas en ADRs y capas con dependencias en una sola dirección, verificadas por lint.',
          'Cada historia de Storybook corre como test con axe en los tres temas, más regresión visual en el CI.',
        ],
        enlaces: [
          { texto: 'Documentación', href: enlaces.kitDocs },
          { texto: 'Código', href: enlaces.kitRepo },
          { texto: 'npm', href: enlaces.kitNpm },
        ],
        tecnologias: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'React Aria', 'Storybook', 'Vitest', 'Nx'],
      },
      {
        titulo: 'Demo del UI kit',
        descripcion:
          'Pantallas de una app real (registro, checkout por pasos, panel de datos, ficha de cliente) armadas solo con los paquetes publicados.',
        puntos: [
          'Prueba el kit como lo usaría cualquier equipo y detecta los componentes que faltan.',
          'Lleva una lista viva de faltantes que alimenta la hoja de ruta del kit.',
        ],
        enlaces: [
          { texto: 'Ver en vivo', href: enlaces.demo },
          { texto: 'Código', href: enlaces.demoRepo },
        ],
        tecnologias: ['React', 'Vite', 'GitHub Pages'],
      },
      {
        titulo: 'open-agent-ia',
        descripcion:
          'Agente de IA con interfaz web y varios proveedores de LLM (Ollama, LM Studio, OpenAI, Groq, Anthropic), pensado para trabajar en local.',
        puntos: [
          'Modos Chat, Agente (ciclo ReAct con herramientas) y Plan (planificar, aprobar y ejecutar).',
          'RAG semántico del espacio de trabajo con ChromaDB y base de conocimiento persistente.',
        ],
        enlaces: [{ texto: 'Código', href: enlaces.agente }],
        tecnologias: ['Python', 'FastAPI', 'ChromaDB', 'WebSocket', 'SQLite'],
      },
    ],
  },
  experiencia: {
    titulo: 'Experiencia',
    intro: 'De los pisos de bodega con escáneres RFID a liderar plataformas nacionales en Azure.',
    items: [
      {
        empresa: 'Novacomp',
        periodo: 'nov. 2016 – hoy',
        desde: '2016-11',
        actual: true,
        roles: [
          {
            cargo: 'Senior .NET / Azure Engineer · Seguridad cloud y DevSecOps',
            periodo: 'oct. 2026 – hoy',
            desde: '2026-10',
            resumen:
              'Plataforma digital de cotización y emisión para una aseguradora: del desarrollo de funcionalidades a la infraestructura y seguridad del AKS.',
            actual: true,
          },
          {
            cargo: 'Tech Lead, arquitecto de software y desarrollador senior · Marchamo Digital (INS)',
            periodo: 'abr. 2025 – hoy',
            desde: '2025-04',
            resumen:
              'Liderazgo técnico, arquitectura y desarrollo de la plataforma cloud-native del marchamo, incluida la app Android con RFID. En producción desde noviembre de 2026; sigo dando soporte.',
            actual: true,
          },
          {
            cargo: 'Ingeniero de software senior / líder técnico',
            periodo: 'nov. 2016 – abr. 2025',
            desde: '2016-11',
            resumen:
              'Líder técnico de hecho en sistemas críticos para INS, BCR, JPS, TEC y SINIRUBE. Inicié Grupo-INS/ui-kit, el sistema de diseño React oficial del INS (más de 525 descargas).',
          },
        ],
      },
      {
        empresa: 'Lidersoft',
        periodo: 'jun. 2015 – nov. 2016',
        desde: '2015-06',
        roles: [
          {
            cargo: 'Analista de sistemas',
            periodo: 'jun. 2015 – nov. 2016',
            desde: '2015-06',
            resumen: 'Desarrollador líder de un ERP a la medida para el Benemérito Cuerpo de Bomberos de Costa Rica (ASP.NET MVC, WCF, SQL Server).',
          },
        ],
      },
      {
        empresa: 'Grupo Diverscan',
        periodo: 'ago. 2012 – may. 2015',
        desde: '2012-08',
        roles: [
          {
            cargo: 'Desarrollador de software',
            periodo: 'ago. 2012 – may. 2015',
            desde: '2012-08',
            resumen:
              'Trazabilidad con RFID e inventario móvil para Chiquita Brands, Heinz, Dos Pinos y el Tribunal Supremo de Elecciones, en terminales Zebra y Motorola. En elecciones municipales y presidenciales trabajé en el control de tulas, documentos y accesos con RFID, bandas y fajas de seguridad. Ahí aprendí a fondo inventarios, movimientos y procesos logísticos: la base de la Cadena de Custodia Digital que años después lideré en Marchamo Digital.',
          },
        ],
      },
      {
        empresa: 'Indico',
        periodo: 'may. 2011 – jun. 2012',
        desde: '2011-05',
        roles: [
          {
            cargo: 'Desarrollador de software',
            periodo: 'may. 2011 – jun. 2012',
            desde: '2011-05',
            resumen: 'Sistemas de negocio en Delphi integrados con QuickBooks para pymes de varias industrias.',
          },
        ],
      },
    ],
  },
  noticias: {
    titulo: 'En las noticias',
    intro:
      'Plataformas en las que trabajé, ya en manos de millones de personas. Las notas hablan del producto, no de mí: aquí cuento qué parte me tocó.',
    leer: 'Leer la nota',
    items: [
      {
        proyecto: 'Marchamo Digital',
        titular: 'Marchamo Digital es una realidad: 1.977.557 consultas y 6.265 pagos en las primeras horas del cobro',
        medio: 'CulturaCR',
        fecha: '2 nov. 2026',
        iso: '2026-11-02',
        href: 'https://culturacr.net/marchamo-digital-es-una-realidad-primeros-pagos/',
        dato: 'Arrancó el cobro del marchamo 2027 para 2 090 602 vehículos; los que tienen parabrisas estrenan la etiqueta RFID.',
        rol: 'Tech lead, arquitecto y desarrollador de la plataforma: microservicio de estados del tag RFID y app Android con lectores Zebra.',
      },
      {
        proyecto: 'Marchamo Digital',
        titular: 'Costa Rica inicia el cobro del marchamo 2027 con nueva etiqueta digital',
        medio: 'Infobae',
        fecha: '2 nov. 2026',
        iso: '2026-11-02',
        href: 'https://www.infobae.com/costa-rica/2026/11/03/costa-rica-inicia-el-cobro-del-marchamo-2027-con-nueva-etiqueta-digital-y-aumentos-en-el-seguro-obligatorio/',
        dato: 'La etiqueta RFID dura hasta diez años y el comprobante en papel pasa a ser digital.',
        rol: 'Diseñé la máquina de estados del tag, la idempotencia y la correlación de eventos que sostienen ese ciclo de vida.',
      },
      {
        proyecto: 'RT Virtual',
        titular: 'Plataforma digital del INS facilita la gestión de accidentes laborales',
        medio: 'La República',
        fecha: '12 feb. 2026',
        iso: '2026-02-12',
        href: 'https://www.larepublica.net/noticia/plataforma-digital-del-ins-facilita-la-gestion-de-accidentes-laborales',
        dato: 'En 2025, el 79 % de los avisos de accidente laboral (110 364) entraron por RT Virtual, que ya se integra con el software de las empresas.',
        rol: 'Reemplacé su pipeline de carga de planillas y lideré su migración a .NET Core + React en Azure.',
      },
    ],
  },
  comoTrabajo: {
    titulo: 'Cómo trabajo',
    items: [
      {
        titulo: 'Primero el negocio',
        texto:
          'Empecé en bodegas con escáneres RFID y todavía hablo con los usuarios finales antes de escribir código.',
      },
      {
        titulo: 'Lidero en la ambigüedad',
        texto:
          'Refinamiento, decisiones técnicas y alineación con todos los interesados, desde la gerencia hasta el piso de operaciones.',
      },
      {
        titulo: 'Hago crecer a las personas',
        texto: 'Varios ingenieros a los que acompañé hoy lideran sus propios módulos.',
      },
      {
        titulo: 'IA en flujos reales',
        texto: 'MCP, Semantic Kernel y agentes de Copilot como herramientas de trabajo diario, con estándares y trazabilidad.',
      },
    ],
  },
  stack: {
    titulo: 'Stack',
    grupos: [
      { titulo: 'Backend', items: ['.NET / C#', 'ASP.NET Core', 'Clean Architecture', 'DDD', 'CQRS', 'Microservicios', 'SQL Server'] },
      { titulo: 'Azure y nube', items: ['AKS', 'Dapr', 'API Management', 'Front Door + WAF', 'Functions', 'Service Bus', 'Event Hub', 'Cosmos DB', 'Entra ID'] },
      { titulo: 'Frontend y móvil', items: ['React', 'TypeScript', 'Sistemas de diseño', 'Accesibilidad', 'Kotlin', 'Jetpack Compose'] },
      { titulo: 'DevSecOps e IA', items: ['GitHub Actions', 'Azure Pipelines', 'NetworkPolicies', 'SOC 2 / ISO 27001', 'MCP', 'Semantic Kernel', 'GitHub Copilot'] },
    ],
  },
  formacion: {
    titulo: 'Formación',
    estudios: [
      { titulo: 'Licenciatura en Ingeniería de Sistemas', lugar: 'Universidad Fidélitas', periodo: '2014 – 2018' },
      { titulo: 'Bachillerato en Ingeniería de Software y Sistemas', lugar: 'Universidad Americana', periodo: '2009 – 2012' },
      { titulo: 'Maestría en Psicología Industrial y Organizacional (cursos completos)', lugar: 'Universidad Latina', periodo: '2014 – 2016' },
    ],
    certificacionesTitulo: 'Certificaciones',
    certificaciones: [
      'Microsoft Certified Professional (MCPS)',
      'Practical GitHub Actions',
      'Communicating with Executives',
    ],
    idiomasTitulo: 'Idiomas',
    idiomas: 'Español nativo · Inglés B2 (EF SET)',
    idiomasCertificado: 'Ver certificado de inglés',
  },
  contacto: {
    titulo: '¿Tu equipo necesita modernizar, asegurar o llevar IA a una plataforma .NET crítica?',
    texto: 'Converso con gusto sobre arquitectura, liderazgo técnico o un proyecto puntual. Escríbeme.',
    correo: 'Escríbeme',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'Descargar CV (PDF)',
  },
  pie: {
    sitio: 'Este sitio',
    hecho: 'Hecha con mi UI kit accesible @frantsiles.',
    kit: 'Ver el kit',
    codigo: 'Código de esta página',
    legal: '© 2026 Francisco Torres Siles',
  },
};

const en: Contenido = {
  meta: {
    titulo: 'Francisco Torres Siles · .NET & Azure Tech Lead',
    descripcion:
      'Tech Lead and .NET / Azure architect with 15+ years modernizing mission-critical systems for insurance, banking and the public sector.',
  },
  ui: {
    saltar: 'Skip to content',
    navegacion: 'Sections',
    idioma: 'Language',
    temaOscuro: 'Use dark theme',
    temaClaro: 'Use light theme',
    nuevaPestana: '(opens in a new tab)',
    loQueHice: 'What I did',
    resultado: 'Outcome',
    miParte: 'My part',
    verCaso: 'See the case',
  },
  // El menú completo se ve desde 1024 px (Header con collapseBelow="lg"); debajo, botón "Menú"
  nav: [
    { id: 'ofrezco', texto: 'Expertise' },
    { id: 'casos', texto: 'Cases' },
    { id: 'proyectos', texto: 'Projects' },
    { id: 'experiencia', texto: 'Experience' },
    { id: 'noticias', texto: 'News' },
    { id: 'como-trabajo', texto: 'How I work' },
    { id: 'contacto', texto: 'Contact' },
  ],
  hero: {
    disponible: 'Remote · working with US time-zone teams',
    nombre: 'Francisco Torres Siles',
    rol: 'Tech Lead · .NET & Azure Architect',
    resumen:
      "I'm the engineer teams call when production breaks at 3 AM, and the one they trust to keep it from breaking again. For 15+ years I've built and modernized mission-critical .NET systems for insurance, banking and public-sector organizations in Costa Rica: systems millions of people and thousands of businesses depend on every month. What I do best is move legacy stacks everyone is afraid to touch to cloud-native architectures on Azure, without stopping the business.",
    ubicacion: 'Cartago, Costa Rica',
    contactar: "Let's talk",
    verCasos: 'See case studies',
  },
  metricas: [
    { valor: '15+', etiqueta: 'years', detalle: 'on mission-critical insurance, banking and public-sector systems' },
    { valor: '15 min → 30 s', etiqueta: 'monthly payroll upload', detalle: 'after replacing the RT Virtual (INS) WCF pipeline', caso: 'rt-virtual' },
    { valor: '−90%', etiqueta: 'support incidents', detalle: 'in the first months after moving to .NET Core + React on Azure', caso: 'rt-virtual' },
    { valor: '0', etiqueta: 'break-ins from the internet', detalle: 'across black-box and stress testing, even with AI probing for gaps', caso: 'seguridad-aks' },
  ],
  ofrezco: {
    titulo: 'What I offer',
    intro: 'Five areas where I have already delivered results in production, each with its proof.',
    items: [
      {
        titulo: 'Modernizing critical .NET systems',
        texto: 'I move legacy systems (WCF, WebForms) to modern .NET, React and Azure in stages, without stopping operations.',
        destino: 'rt-virtual',
        destinoTexto: 'See the case',
      },
      {
        titulo: 'AKS security and DevSecOps',
        texto: 'Defense in depth for Kubernetes platforms: WAF at the edge, NetworkPolicy segmentation, API Management and gap analysis against SOC 2 and ISO 27001.',
        destino: 'seguridad-aks',
        destinoTexto: 'See the case',
      },
      {
        titulo: 'AI applied to engineering',
        texto: "Standards, skills and agents that double a team's capacity, with CI/CD and tiered review so quality keeps up with speed.",
        destino: 'ia',
        destinoTexto: 'See the case',
      },
      {
        titulo: 'Architecture and technical leadership',
        texto: 'From requirements and data modeling to production, hand in hand with the business, the PO and the chief architect. Technical designs, refinement and mentoring.',
        destino: 'marchamo',
        destinoTexto: 'See the case',
      },
      {
        titulo: 'RFID traceability',
        texto: 'Inventory, stock movements and chain of custody: from warehouses and elections with Zebra readers to cloud platforms.',
        destino: 'experiencia',
        destinoTexto: 'See the experience',
      },
    ],
  },
  casos: {
    titulo: 'Case studies',
    intro: 'Real problems, what I did and what changed. Clients are listed publicly on my LinkedIn profile.',
    items: [
      {
        id: 'rt-virtual',
        titulo: 'From 15 minutes to 30 seconds',
        cliente: 'RT Virtual · Instituto Nacional de Seguros (INS)',
        contexto:
          "The system every employer in Costa Rica uses monthly to file payroll and report workplace accidents, one of INS's largest revenue channels. The monthly upload took about 15 minutes on a WCF pipeline.",
        hice: [
          'Replaced the WCF pipeline with a .NET Core API with idempotency, retries and full observability.',
          'Led the re-platform: Azure App Services, BFF, DDD, React, GitHub Actions and Application Insights.',
        ],
        resultado:
          "Uploads dropped to ~30 seconds and support incidents fell ~90%. That result kicked off INS's organization-wide WCF/WebForms → .NET Core + React + Azure modernization program.",
        cifra: { valor: '15 min → 30 s', texto: 'per monthly payroll upload' },
        tecnologias: ['.NET Core', 'React', 'Azure App Services', 'DDD', 'GitHub Actions', 'Application Insights'],
      },
      {
        id: 'marchamo',
        titulo: 'Marchamo Digital: a 24x7 RFID platform',
        cliente: 'Instituto Nacional de Seguros (INS)',
        contexto:
          "Modernization of Costa Rica's annual vehicle circulation permit: a cloud-native platform managing the full lifecycle of vehicle RFID tags, with end-to-end traceability, immutable auditing and 24x7 operation.",
        hice: [
          "Involved from requirements and analysis through architecture, side by side with the chief architect, who accepted or refined my proposals. As tech lead I ran refinement and acceptance criteria with the client's PO and business teams.",
          "The solution grew out of my earlier demos and projects (Web API, React and INS's UI kit), built together with bSide, Microsoft and GBM.",
          'Designed the data model: first an entity-relationship schema for SQL Managed Instance and, after the move to Cosmos DB, the new document and collection design.',
          'Drawing on my RFID background, I led the Digital Chain of Custody for the tags. Co-designed core areas (AKS + Dapr, API Management, Cosmos DB, Redis, Entra ID) and authored 50+ technical designs: rules engine, idempotency and the tag state machine.',
          'Main developer of the core transactional-states microservice (.NET, Clean Architecture, CQRS, Polly, Redis).',
          'Built from scratch the enterprise Android app (Kotlin, Jetpack Compose, Hilt, MVI, MSAL) that reads UHF tags with Zebra RFD8500 readers.',
          "JMeter load tests that found the platform's first bottleneck, a platform health monitor, runbooks and blameless postmortems.",
        ],
        resultado:
          'My reference microservice base is now the standard for new services in the program, and I advised other INS teams on Azure and CI/CD.',
        cifra: { valor: '50+', texto: 'technical designs, from data model to tag' },
        tecnologias: ['AKS', 'Dapr', 'Cosmos DB', 'API Management', 'Kotlin', 'Jetpack Compose', 'Zebra RFID'],
      },
      {
        id: 'seguridad-aks',
        titulo: 'Defense in depth for a production AKS',
        cliente: "An insurer's digital quoting and issuance platform",
        contexto:
          'An insurance platform on AKS with too much public exposure: public LoadBalancers, Swagger and internal routes reachable from the internet.',
        hice: [
          'Designed and rolled out 6 layers: Azure Front Door + WAF in blocking mode, App Gateway for Containers locked to the edge, NGINX allow-listing and rate limiting, internal-only services and per-service NetworkPolicies.',
          'Segmented the cluster with 30 NetworkPolicies (ingress and egress) with zero service disruption, using change windows and rollback plans.',
          'Remediated web security findings (HSTS, nonce-based CSP, Permissions-Policy, frame-ancestors) and wrote a gap report against SOC 2 and ISO/IEC 27001.',
          'Designed the move to Azure API Management with a transparent .NET BFF: no consumer had to change.',
          'Designed a temporary test-access policy: the team or IP running the tests was allowed in only for a defined time window and under its own rules, so real stress tests could run without opening up the platform.',
        ],
        resultado:
          'No access attempt from the internet got in: not in black-box testing, not under stress testing, not even with AI models probing for gaps.',
        cifra: { valor: '0', texto: 'break-ins from the internet' },
        tecnologias: ['AKS', 'Azure Front Door', 'WAF', 'NGINX', 'NetworkPolicies', 'API Management', 'DevSecOps'],
      },
      {
        id: 'ia',
        titulo: 'AI on the team: twice the capacity and a new bottleneck',
        cliente: 'Development teams at INS and an insurer',
        contexto:
          'Large teams where every user story, design and review depended on who did it. There was no standard an AI could follow.',
        hice: [
          "Designed a GitHub Copilot ecosystem of 18 skills and 9 specialized agents that encode the team's standards, from user-story blueprints to PR reviews.",
          'Built a knowledge base that turns backlog items into structured context for AI agents and generates technical deliverables, with story → design → code traceability.',
          'Made automated tests a mandatory PR gate across 12 microservice repos (pilot: 4,500+ passing tests).',
          'When code review and QA became the bottleneck, we restructured the flow into levels with CI/CD and a review agent: L1 automated (follows the standard, no secrets), L2 reviewer plus AI (does what the story asks, no errors, agreed approach), L3 QA against acceptance criteria, L4 business users in the QA environment and L5 pre-production and production.',
        ],
        resultado:
          'Each person went from 3 to 5–6 tasks in the same budgeted time, and stories grew from small changes into complete features. Careless mistakes, like a forgotten validation, all but disappeared: what remains comes from external APIs, permissions or changing requirements.',
        cifra: { valor: '3 → 5–6', texto: 'tasks per person in the same time' },
        tecnologias: ['GitHub Copilot', 'MCP', 'Semantic Kernel', 'Azure Pipelines'],
      },
    ],
  },
  propios: {
    titulo: 'Side projects',
    intro: 'Open source you can review right now. This very page is built with my UI kit.',
    items: [
      {
        titulo: '@frantsiles accessible UI kit',
        descripcion:
          'A React 19 design system meeting WCAG 2.2 AA, with three themes (light, dark and high contrast) and Spanish and English strings.',
        puntos: [
          'Nx + pnpm monorepo with three packages published on npm: tokens, icons and components.',
          'Decisions recorded as ADRs, and one-way layered dependencies enforced by lint.',
          'Every Storybook story runs as a test with axe in all three themes, plus visual regression in CI.',
        ],
        enlaces: [
          { texto: 'Docs', href: enlaces.kitDocs },
          { texto: 'Code', href: enlaces.kitRepo },
          { texto: 'npm', href: enlaces.kitNpm },
        ],
        tecnologias: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'React Aria', 'Storybook', 'Vitest', 'Nx'],
      },
      {
        titulo: 'UI kit demo',
        descripcion:
          'Real app screens (sign-up, multi-step checkout, data panel, customer profile) built only with the published packages.',
        puntos: [
          'Tests the kit the way any team would use it and surfaces missing components.',
          "Keeps a live list of missing components that feeds the kit's roadmap.",
        ],
        enlaces: [
          { texto: 'Live demo', href: enlaces.demo },
          { texto: 'Code', href: enlaces.demoRepo },
        ],
        tecnologias: ['React', 'Vite', 'GitHub Pages'],
      },
      {
        titulo: 'open-agent-ia',
        descripcion:
          'An AI agent with a web UI and multiple LLM providers (Ollama, LM Studio, OpenAI, Groq, Anthropic), designed to run locally.',
        puntos: [
          'Chat, Agent (ReAct loop with tools) and Plan (plan, approve, execute) modes.',
          'Semantic workspace RAG with ChromaDB and a persistent knowledge base.',
        ],
        enlaces: [{ texto: 'Code', href: enlaces.agente }],
        tecnologias: ['Python', 'FastAPI', 'ChromaDB', 'WebSocket', 'SQLite'],
      },
    ],
  },
  experiencia: {
    titulo: 'Experience',
    intro: 'From warehouse floors with RFID scanners to leading national platforms on Azure.',
    items: [
      {
        empresa: 'Novacomp',
        periodo: 'Nov 2016 – present',
        desde: '2016-11',
        actual: true,
        roles: [
          {
            cargo: 'Senior .NET / Azure Engineer · Cloud Security & DevSecOps',
            periodo: 'Oct 2026 – present',
            desde: '2026-10',
            resumen:
              "An insurer's digital quoting and issuance platform: grew from feature development into AKS infrastructure and security.",
            actual: true,
          },
          {
            cargo: 'Tech Lead, Software Architect & Senior Developer · Marchamo Digital (INS)',
            periodo: 'Apr 2025 – present',
            desde: '2025-04',
            resumen:
              'Technical leadership, architecture and development of the cloud-native vehicle permit platform, including the RFID Android app. Live in production since November 2026; I still provide support.',
            actual: true,
          },
          {
            cargo: 'Senior Software Engineer / Technical Lead',
            periodo: 'Nov 2016 – Apr 2025',
            desde: '2016-11',
            resumen:
              "De facto technical lead on mission-critical systems for INS, BCR, JPS, TEC and SINIRUBE. Started Grupo-INS/ui-kit, INS's official React design system (525+ downloads).",
          },
        ],
      },
      {
        empresa: 'Lidersoft',
        periodo: 'Jun 2015 – Nov 2016',
        desde: '2015-06',
        roles: [
          {
            cargo: 'Systems Analyst',
            periodo: 'Jun 2015 – Nov 2016',
            desde: '2015-06',
            resumen: "Lead developer of a custom ERP for Costa Rica's national fire department (ASP.NET MVC, WCF, SQL Server).",
          },
        ],
      },
      {
        empresa: 'Grupo Diverscan',
        periodo: 'Aug 2012 – May 2015',
        desde: '2012-08',
        roles: [
          {
            cargo: 'Software Developer',
            periodo: 'Aug 2012 – May 2015',
            desde: '2012-08',
            resumen:
              "RFID traceability and mobile inventory for Chiquita Brands, Heinz, Dos Pinos and Costa Rica's Supreme Electoral Tribunal, on Zebra and Motorola handhelds. In municipal and presidential elections I worked on tracking sealed election-material bags, documents and access with RFID, security bands and seals. That's where I mastered inventory, stock movements and logistics processes: the foundation of the Digital Chain of Custody I went on to lead on Marchamo Digital.",
          },
        ],
      },
      {
        empresa: 'Indico',
        periodo: 'May 2011 – Jun 2012',
        desde: '2011-05',
        roles: [
          {
            cargo: 'Software Developer',
            periodo: 'May 2011 – Jun 2012',
            desde: '2011-05',
            resumen: 'Delphi business systems integrated with QuickBooks for SMBs across several industries.',
          },
        ],
      },
    ],
  },
  noticias: {
    titulo: 'In the news',
    intro:
      "Platforms I worked on, now in the hands of millions of people. The stories are about the product, not about me: here is the part I owned.",
    leer: 'Read the story',
    items: [
      {
        proyecto: 'Marchamo Digital',
        titular: 'Marchamo Digital is live: 1,977,557 lookups and 6,265 payments in the first hours (in Spanish)',
        medio: 'CulturaCR',
        fecha: 'Nov 2, 2026',
        iso: '2026-11-02',
        href: 'https://culturacr.net/marchamo-digital-es-una-realidad-primeros-pagos/',
        dato: "Collection of Costa Rica's 2027 vehicle permit started for 2,090,602 vehicles; those with a windshield now carry the RFID tag.",
        rol: 'Tech lead, architect and developer on the platform: the RFID tag states microservice and the Android app with Zebra readers.',
      },
      {
        proyecto: 'Marchamo Digital',
        titular: 'Costa Rica starts collecting the 2027 marchamo with a new digital tag (in Spanish)',
        medio: 'Infobae',
        fecha: 'Nov 2, 2026',
        iso: '2026-11-02',
        href: 'https://www.infobae.com/costa-rica/2026/11/03/costa-rica-inicia-el-cobro-del-marchamo-2027-con-nueva-etiqueta-digital-y-aumentos-en-el-seguro-obligatorio/',
        dato: 'The RFID tag lasts up to ten years and the paper receipt becomes digital.',
        rol: 'I designed the tag state machine, idempotency and event correlation behind that lifecycle.',
      },
      {
        proyecto: 'RT Virtual',
        titular: "INS's digital platform eases workplace accident management (in Spanish)",
        medio: 'La República',
        fecha: 'Feb 12, 2026',
        iso: '2026-02-12',
        href: 'https://www.larepublica.net/noticia/plataforma-digital-del-ins-facilita-la-gestion-de-accidentes-laborales',
        dato: "In 2025, 79% of workplace accident reports (110,364) came in through RT Virtual, which now integrates with employers' software.",
        rol: 'I replaced its payroll-upload pipeline and led its migration to .NET Core + React on Azure.',
      },
    ],
  },
  comoTrabajo: {
    titulo: 'How I work',
    items: [
      {
        titulo: 'Business first',
        texto: 'I started on warehouse floors with RFID scanners, and I still talk to end users before writing code.',
      },
      {
        titulo: 'I lead through ambiguity',
        texto: 'Refinement, technical decisions and stakeholder alignment, from executives to the operations floor.',
      },
      {
        titulo: 'I grow people',
        texto: 'Several engineers I mentored now lead their own modules.',
      },
      {
        titulo: 'AI in real workflows',
        texto: 'MCP, Semantic Kernel and Copilot agents as everyday working tools, with standards and traceability.',
      },
    ],
  },
  stack: {
    titulo: 'Stack',
    grupos: [
      { titulo: 'Backend', items: ['.NET / C#', 'ASP.NET Core', 'Clean Architecture', 'DDD', 'CQRS', 'Microservices', 'SQL Server'] },
      { titulo: 'Azure & cloud', items: ['AKS', 'Dapr', 'API Management', 'Front Door + WAF', 'Functions', 'Service Bus', 'Event Hub', 'Cosmos DB', 'Entra ID'] },
      { titulo: 'Frontend & mobile', items: ['React', 'TypeScript', 'Design systems', 'Accessibility', 'Kotlin', 'Jetpack Compose'] },
      { titulo: 'DevSecOps & AI', items: ['GitHub Actions', 'Azure Pipelines', 'NetworkPolicies', 'SOC 2 / ISO 27001', 'MCP', 'Semantic Kernel', 'GitHub Copilot'] },
    ],
  },
  formacion: {
    titulo: 'Education',
    estudios: [
      { titulo: "Licentiate degree in Systems Engineering", lugar: 'Universidad Fidélitas', periodo: '2014 – 2018' },
      { titulo: "Bachelor's degree in Software & Systems Engineering", lugar: 'Universidad Americana', periodo: '2009 – 2012' },
      { titulo: "Master's in Industrial & Organizational Psychology (coursework completed)", lugar: 'Universidad Latina', periodo: '2014 – 2016' },
    ],
    certificacionesTitulo: 'Certifications',
    certificaciones: [
      'Microsoft Certified Professional (MCPS)',
      'Practical GitHub Actions',
      'Communicating with Executives',
    ],
    idiomasTitulo: 'Languages',
    idiomas: 'Native Spanish · English B2 (EF SET)',
    idiomasCertificado: 'View English certificate',
  },
  contacto: {
    titulo: 'Does your team need to modernize, secure or bring AI into a critical .NET platform?',
    texto: 'Happy to talk architecture, technical leadership or a specific project. Drop me a line.',
    correo: 'Email me',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'Download CV (PDF)',
  },
  pie: {
    sitio: 'This site',
    hecho: 'Built with my accessible UI kit @frantsiles.',
    kit: 'See the kit',
    codigo: 'Source of this page',
    legal: '© 2026 Francisco Torres Siles',
  },
};

export const contenido: Record<Idioma, Contenido> = { es, en };
