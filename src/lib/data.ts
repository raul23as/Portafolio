import type { Project } from "@/types";

const projectsData: Project[] = [
  {
    slug: "smart-sales-analytics",
    title: "Smart Sales Analytics",
    description:
      "Sistema de análisis de ventas con pipeline ETL en Python, modelo dimensional en PostgreSQL, API con FastAPI y dashboard en Next.js.",
    detailDescription:
      "Smart Sales Analytics es un sistema de análisis comercial desarrollado para demostrar un flujo completo de Data Engineering, desde la extracción y transformación de datos operacionales hasta su almacenamiento en un modelo analítico y visualización mediante un dashboard ejecutivo. El sistema utiliza un pipeline ETL desarrollado en Python para procesar información de productos, clientes y ventas. Los datos transformados se almacenan en PostgreSQL utilizando tablas de dimensiones, una tabla de hechos y resúmenes analíticos. Finalmente, FastAPI expone los indicadores mediante una API REST que es consumida por un dashboard desarrollado con Next.js.",
    objective:
      "Construir una solución que transforme datos operacionales de ventas en indicadores comerciales útiles, aplicando conceptos de backend, SQL, procesos ETL, modelado dimensional, APIs REST y visualización de datos.",
    architecture: {
      summary:
        "Los datos operacionales son extraídos desde una API REST, transformados mediante un pipeline ETL y cargados en tablas analíticas de PostgreSQL. El backend consulta este modelo y entrega los indicadores al dashboard web.",
      steps: [
        "Datos operacionales de productos, clientes y ventas",
        "API REST desarrollada con FastAPI",
        "Extracción de datos mediante Python",
        "Transformación y limpieza de la información",
        "Carga de datos en PostgreSQL",
        "Modelo analítico con dimensiones y tabla de hechos",
        "Endpoint de métricas /dashboard",
        "Dashboard ejecutivo desarrollado con Next.js",
      ],
    },
    features: [
      { title: "Gestión de datos", description: "Gestión básica de productos, clientes y ventas mediante una API REST." },
      { title: "Registro de ventas", description: "Registro de ventas con múltiples productos." },
      { title: "Extracción", description: "Extracción de datos operacionales desde endpoints de FastAPI." },
      { title: "Transformación", description: "Limpieza, cruce y transformación de datos mediante Python." },
      { title: "Carga", description: "Carga de información procesada en PostgreSQL." },
      { title: "Modelo dimensional", description: "Construcción de un modelo dimensional básico." },
      { title: "Resúmenes analíticos", description: "Generación de resúmenes analíticos por fecha y categoría." },
      { title: "KPIs comerciales", description: "Exposición de KPIs comerciales mediante el endpoint /dashboard." },
      { title: "Dashboard web", description: "Visualización de indicadores en un dashboard web responsive." },
    ],
    indicators: [
      "Ventas totales",
      "Cantidad de productos vendidos",
      "Ticket promedio",
      "Producto más vendido",
      "Cliente con mayor volumen de compra",
      "Ventas por producto",
      "Ventas por categoría",
      "Ventas por día",
      "Cantidad de ventas diarias",
    ],
    dataModel: {
      description:
        "El sistema separa los datos operacionales de los datos analíticos. El modelo dimensional está compuesto por dimensiones de productos y clientes, una tabla de hechos de ventas y tablas de resumen utilizadas para generar los indicadores del dashboard.",
      groups: [
        {
          title: "Tablas operacionales",
          tables: ["categorias", "clientes", "productos", "ventas", "detalle_ventas"],
        },
        {
          title: "Tablas analíticas",
          tables: [
            "dim_productos",
            "dim_clientes",
            "fact_ventas",
            "resumen_ventas_diarias",
            "resumen_ventas_categoria",
            "vw_ventas_analiticas",
          ],
        },
      ],
    },
    participation:
      "Desarrollé la arquitectura del proyecto, la API REST con FastAPI, el modelo de datos en PostgreSQL y el pipeline ETL en Python. También implementé el dashboard en Next.js para consumir la información analítica y presentar los principales KPIs comerciales.",
    projectLabel: "Proyecto personal",
    image: "/projects/smart-sales-analytics-dashboard.jpeg",
    imageAlt: "Dashboard del sistema Smart Sales Analytics",
    technologies: [
      "Python", "FastAPI", "SQLAlchemy", "Uvicorn", "API REST",
      "Python ETL", "SQL", "Modelado dimensional", "Tabla de hechos",
      "Tablas de dimensiones", "Procesos Extract, Transform y Load",
      "PostgreSQL", "Next.js", "React", "TypeScript", "Tailwind CSS",
    ],
    technologyGroups: [
      { title: "Backend", technologies: ["Python", "FastAPI", "SQLAlchemy", "Uvicorn", "API REST"] },
      { title: "Data Engineering", technologies: ["Python ETL", "SQL", "Modelado dimensional", "Tabla de hechos", "Tablas de dimensiones", "Procesos Extract, Transform y Load"] },
      { title: "Base de datos", technologies: ["PostgreSQL"] },
      { title: "Frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
    ],
    cardTechnologies: ["Python", "FastAPI", "PostgreSQL", "Next.js", "ETL"],
    repositoryLinks: [
      { label: "Ver frontend", url: "https://github.com/raul23as/sales-web", ariaLabel: "Ver frontend de Smart Sales Analytics en GitHub" },
      { label: "Ver backend y ETL", url: "https://github.com/raul23as/sales-analytics-system", ariaLabel: "Ver backend y ETL de Smart Sales Analytics en GitHub" },
    ],
    featured: true,
  },
  {
    slug: "divino-house",
    title: "Divino House",
    description:
      "Plataforma full-stack para una mueblería: controla stock, cuentas y entregas con validación del repartidor, e incorpora una IA que recomienda cómo vender los productos de menor rotación.",
    detailDescription:
      "Divino House es una plataforma web full-stack desarrollada para digitalizar la gestión comercial y operativa de una empresa dedicada a la venta y fabricación de muebles. El sistema está diseñado para centralizar la administración de productos, categorías, usuarios, cotizaciones personalizadas, pedidos, pagos, entregas y procesos de producción. La solución combina un frontend en Next.js, un backend en NestJS con Prisma ORM y PostgreSQL, y una aplicación móvil en Flutter para clientes y repartidores. Además, incorpora una IA que analiza las ventas y el stock para recomendar acciones sobre los productos menos vendidos.",
    objective:
      "Crear una plataforma escalable que permita organizar las operaciones internas de una mueblería y, progresivamente, ofrecer una experiencia de comercio electrónico para la venta y personalización de muebles.",
    problemSolution:
      "Una mueblería puede manejar productos, cotizaciones personalizadas, pedidos, pagos, producción y entregas mediante procesos separados o manuales. Esto dificulta el seguimiento de cada venta y reduce la visibilidad de las operaciones del negocio. Divino House propone centralizar estos procesos en una plataforma web, proporcionando herramientas administrativas para el equipo interno y preparando una experiencia digital para los futuros clientes de la tienda.",
    achievements: [
      "Optimicé la gestión del personal de reparto: cada entrega se asigna a un repartidor y solo se da por cerrada cuando él la valida con fotos, firma en pantalla y ubicación.",
      "Centralicé en una sola plataforma el control de stock y de las cuentas de la empresa (pedidos, pagos y cuentas entrantes), reemplazando procesos manuales y separados.",
      "Integré una IA que identifica los productos menos vendidos y recomienda descuentos para impulsar su venta; el administrador aprueba o rechaza cada recomendación.",
    ],
    featuresTitle: "Módulos del sistema",
    modules: [
      {
        title: "Autenticación y seguridad",
        items: ["Registro e inicio de sesión", "Recuperación de contraseña", "Verificación mediante correo electrónico", "Gestión de roles y permisos", "Autenticación con JWT y Passport", "Protección de rutas", "Limitación de peticiones mediante throttling"],
      },
      {
        title: "Catálogo",
        items: ["Administración de categorías", "Registro y actualización de productos", "Precio base y control de stock", "Imágenes asociadas a los productos", "Control de productos activos e inactivos", "Gestión de materiales y características de muebles"],
      },
      {
        title: "Cotizaciones personalizadas",
        items: ["Solicitud de muebles personalizados", "Selección de materiales, colores y medidas", "Registro de observaciones del cliente", "Imágenes adjuntas como referencia", "Seguimiento del estado de las cotizaciones"],
      },
      {
        title: "Pedidos y ventas",
        items: ["Gestión del carrito de compras", "Creación de pedidos", "Productos y subtotales por pedido", "Seguimiento del estado de los pedidos", "Registro de pagos y métodos de pago"],
      },
      {
        title: "Operaciones",
        items: ["Programación y seguimiento de entregas", "Asignación de entregas a repartidores", "Validación de la entrega con fotos, firma y ubicación", "Reporte de incidencias en ruta", "Gestión de direcciones", "Generación de órdenes de producción", "Estados del proceso de fabricación", "Control de fechas estimadas y reales"],
      },
      {
        title: "Experiencia del cliente",
        items: ["Productos favoritos", "Opiniones y reseñas", "Notificaciones", "Chatbot para consultas básicas"],
      },
      {
        title: "Panel administrativo",
        items: ["Administración de usuarios", "Gestión de roles y permisos", "Administración de productos y categorías", "Gestión de materiales", "Control de cotizaciones y pedidos", "Visualización de reportes y operaciones"],
      },
      {
        title: "Recomendaciones con IA",
        items: ["Análisis de ventas y stock por producto", "Detección de productos de baja rotación", "Sugerencia de descuentos con nivel de confianza y riesgo", "Aprobación o rechazo por parte del administrador", "Control de uso y costo de la IA"],
      },
    ],
    statusDescription:
      "El panel administrativo, el módulo de entregas con validación del repartidor, el control de stock y las recomendaciones con IA ya están implementados. La aplicación móvil cubre catálogo, carrito, cuenta del cliente y panel del repartidor.",
    projectStatus: [
      { label: "Panel administrativo", value: "Implementado" },
      { label: "Entregas y panel del repartidor", value: "Implementado" },
      { label: "Recomendaciones con IA", value: "Implementado" },
      { label: "Aplicación móvil (Flutter)", value: "Funcional" },
      { label: "Despliegue en producción", value: "Pendiente" },
    ],
    machineLearning:
      "El sistema analiza el historial de ventas y el stock de cada producto para detectar los de menor rotación. A partir de ese análisis, una IA genera recomendaciones de descuento con su justificación, nivel de confianza y riesgo; si el servicio de IA no está disponible, se usa un análisis local de respaldo. El administrador decide qué recomendaciones aplicar.",
    architectureTitle: "Arquitectura del proyecto",
    architecture: {
      summary:
        "El proyecto utiliza una arquitectura separada entre frontend y backend. Next.js se encarga de la interfaz del panel administrativo y la futura tienda online, mientras que NestJS administra la lógica de negocio, autenticación y API. Prisma ORM conecta el backend con PostgreSQL para gestionar las entidades y relaciones del sistema.",
      steps: ["Frontend Next.js", "API REST con NestJS", "Prisma ORM", "PostgreSQL"],
    },
    participation:
      "Participé en el desarrollo de Divino House como parte de un equipo académico, colaborando en la construcción de una plataforma full-stack para la gestión administrativa y comercial de una mueblería. Mi trabajo incluyó la integración de interfaces, servicios backend, base de datos y los módulos de entregas, stock, cuentas e IA.",
    projectLabel: "Proyecto colaborativo",
    image: "/projects/divino-house-admin.jpeg",
    imageAlt: "Panel administrativo de Divino House",
    technologies: [
      "Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Axios", "React Hook Form", "Zod", "Lucide React", "Recharts",
      "NestJS 11", "Node.js", "Prisma ORM", "API REST", "JWT", "Passport", "Swagger", "Nodemailer", "Class Validator", "Class Transformer",
      "PostgreSQL", "Flutter", "OpenAI API", "Handlebars", "Git", "GitHub",
    ],
    technologyGroups: [
      { title: "Frontend", technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Axios", "React Hook Form", "Zod", "Lucide React", "Recharts"] },
      { title: "Backend", technologies: ["NestJS 11", "Node.js", "TypeScript", "Prisma ORM", "API REST", "JWT", "Passport", "Swagger", "Nodemailer", "Class Validator", "Class Transformer"] },
      { title: "Base de datos", technologies: ["PostgreSQL"] },
      { title: "Móvil", technologies: ["Flutter"] },
      { title: "IA", technologies: ["OpenAI API"] },
      { title: "Otros", technologies: ["Handlebars", "Git", "GitHub"] },
    ],
    cardTechnologies: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "IA"],
    cardBadges: ["Proyecto colaborativo"],
    githubUrl: "https://github.com/Tecsupsoft/tfc-2026-01-grupo-grupo19",
    featured: true,
  },
];

const projectOrder = ["smart-sales-analytics", "divino-house"];

export const projects = [...projectsData].sort(
  (a, b) => projectOrder.indexOf(a.slug) - projectOrder.indexOf(b.slug),
);

export const personalInfo = {
  name: "Raúl Infante",
  title: "Full Stack Developer",
  description: "Desarrollador apasionado por crear experiencias web excepcionales",
  email: "raulinfante46@gmail.com",
  github: "https://github.com/raul23as",
  linkedin: "https://www.linkedin.com/in/guillermo-raul-infante-fasce-945443350/",
  siteUrl: "https://tuportafolio.com",
  avatar: "/images/foto-de-perfil.jpeg",
};
