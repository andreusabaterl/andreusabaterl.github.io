export const languages = {
  en: 'English',
  ca: 'Català',
  es: 'Español',
};

export const defaultLang = 'en';

export type Lang = keyof typeof languages;

const en = {
  // Metadata
  'meta.title': 'Andreu Sabater López — Software Engineer | Applied AI & LLM Systems',
  'meta.description': 'Software Engineer in Barcelona building production AI and LLM systems: backend engineering, asynchronous processing, Kubernetes and reliability.',

  // Accessibility
  'a11y.skip': 'Skip to content',
  'a11y.theme': 'Toggle dark mode',
  'a11y.language': 'Change language',
  'a11y.nav': 'Main navigation',
  'a11y.avatar': 'Portrait of Andreu Sabater López',

  // Navigation
  'nav.projects': 'Projects',
  'nav.experience': 'Experience',
  'nav.skills': 'Skills',
  'nav.github': 'GitHub',
  'nav.contact': 'Contact',

  // Hero
  'hero.role': 'Software Engineer · Applied AI & LLM Systems',
  'hero.status': 'Currently at Emburse · Barcelona, Spain',
  'hero.description': 'I focus on {llm}, {backend} and {reliability}. I enjoy owning complex systems end to end, from architecture and deployment to observability and how they behave in the product.',
  'hero.hl.llm': 'production AI & LLM systems',
  'hero.hl.backend': 'backend engineering',
  'hero.hl.reliability': 'reliability',
  'hero.growth': 'I keep growing, not only technically but also in ownership, collaboration, decision-making and understanding the product and business behind the code.',
  'hero.contact': 'Contact me',
  'hero.resume': 'Resume',

  // Stats
  'stats.years': 'Years Experience',
  'stats.technologies': 'Technologies',
  'stats.commits': 'Commits This Year',

  // Projects
  'section.projects': 'Selected Projects',
  'project.featured': 'Featured',
  'project.llm.context': 'Emburse · 2026',
  'project.llm.scale': '1M+ requests/day',
  'project.llm.title': 'Production LLM Platform Migration',
  'project.llm.subtitle': 'From AWS Lambda/Chalice to FastAPI on Kubernetes',
  'project.llm.summary': 'Migration of a production LLM-powered document intelligence service, handling more than 1 million requests a day, from AWS Lambda/Chalice to FastAPI on Kubernetes. I designed and implemented major parts of the new API and asynchronous worker runtime, gradual traffic routing, safe fallback, autoscaling and observability, all while keeping the existing service contract stable.',
  'project.llm.hl1.title': 'Stable contract',
  'project.llm.hl1.text': 'Clients keep the same API. The existing Lambda entry point decides where each asynchronous job runs.',
  'project.llm.hl2.title': 'Gradual rollout',
  'project.llm.hl2.text': 'Feature-flagged, percentage-based routing to EKS, with a fallback to the Lambda queue.',
  'project.llm.hl3.title': 'Elastic workers',
  'project.llm.hl3.text': 'FastAPI enqueues jobs on SQS and KEDA scales the worker pods with queue depth.',
  'project.llm.hl4.title': 'Observable by design',
  'project.llm.hl4.text': 'Metrics, logs and traces for both pipelines to compare behaviour before shifting more traffic.',
  'project.llm.image.alt': 'Architecture diagram. API Gateway sends requests to an AWS Lambda entry point. Synchronous requests are processed on Lambda. Asynchronous requests either follow the existing Lambda pipeline (SQS queue, Lambda worker, LLM transcription) or, when feature-flagged, go to the new EKS pipeline (FastAPI, SQS queue, worker pods autoscaled by KEDA, LLM transcription), falling back to the Lambda queue if EKS does not accept them. Both pipelines share S3 and DynamoDB storage and are observed through metrics, logs and traces.',
  'project.llm.image.caption': 'High-level architecture during the rollout',
  'project.llm.image.open': 'Open full size',
  'project.llm.details': 'Architecture & my role',
  'project.llm.challenge.title': 'The challenge',
  'project.llm.challenge.text': 'The service extracts structured data from receipts, invoices and travel documents through an LLM-based pipeline. Its asynchronous processing ran on AWS Lambda/Chalice. The goal was to move that processing to a Kubernetes-based runtime without disrupting existing integrations or putting production traffic at risk.',
  'project.llm.how.title': 'How it works',
  'project.llm.how.1': 'API Gateway keeps routing to the existing Lambda entry point, and synchronous requests stay on Lambda.',
  'project.llm.how.2': 'For asynchronous requests, a feature flag decides, by percentage of traffic, whether a job stays on the Lambda queue or is forwarded to FastAPI on EKS.',
  'project.llm.how.3': 'FastAPI enqueues the job on its own SQS queue. Worker pods consume it and run the LLM transcription, and KEDA scales them based on queue depth.',
  'project.llm.how.4': 'If EKS does not accept a forwarded request, it falls back to the Lambda queue, so rollout issues never block processing.',
  'project.llm.how.5': 'Both pipelines share S3 (documents and results) and DynamoDB (metadata and job state), so clients read results the same way wherever a job ran.',
  'project.llm.role.title': 'My role',
  'project.llm.role.text': 'This was a team effort. I led and implemented major parts of it: the new FastAPI API and asynchronous worker runtime, the deployment infrastructure, the feature-flagged routing with safe fallback, KEDA autoscaling and the observability we used to validate each rollout step.',

  // Experience
  'section.experience': 'Experience',
  'experience.emburse.role': 'Software Engineer',
  'experience.emburse.when': 'Dec 2025 – Present',
  'experience.emburse.location': 'Barcelona',
  'experience.emburse.desc1': 'Build and operate a production document-intelligence service that extracts structured data from receipts, invoices and travel documents using LLMs and deterministic post-processing.',
  'experience.emburse.desc2': 'Led major parts of the migration from AWS Lambda/Chalice to FastAPI on Kubernetes: asynchronous workers, deployment infrastructure and a gradual production rollout.',
  'experience.emburse.desc3': 'Improve extraction quality through prompt design, schema evolution and post-processing across document types and use cases.',
  'experience.emburse.desc4': 'Strengthen reliability with OpenTelemetry metrics, Grafana dashboards, structured logging and hands-on production troubleshooting.',
  'experience.emburse.desc5': 'Work with Product and fellow engineers to refine requirements, make technical decisions and review changes.',
  'experience.cleverea.role': 'Backend Engineer',
  'experience.cleverea.when': 'Sep 2024 – Dec 2025',
  'experience.cleverea.location': 'Barcelona',
  'experience.cleverea.desc1': 'Built and maintained Python/Django services, REST APIs and integrations with external and internal services, following microservices and hexagonal architecture.',
  'experience.cleverea.desc2': 'Led the integration of Generative AI (OpenAI, LangChain, Twelve Labs) for large-context summarization and multimodal content analysis.',
  'experience.cleverea.desc3': 'Worked with CI/CD, TDD, code reviews, monitoring and troubleshooting.',

  // Skills
  'section.skills': 'Skills',
  'skills.subtitle': 'The stack and practices I work with day to day.',
  'skills.group.backend': 'Backend',
  'skills.group.ai': 'AI / LLM',
  'skills.group.cloud': 'Cloud & Platform',
  'skills.group.observability': 'Observability & Reliability',
  'skills.group.databases': 'Databases',
  'skills.practices': 'Practices',
  'skills.other': 'Also worked with',
  'skills.item.rest': 'REST APIs',
  'skills.item.async': 'Async processing',
  'skills.item.llm': 'LLM integration',
  'skills.item.prompt': 'Prompt design',
  'skills.item.extraction': 'Structured extraction',
  'skills.item.schema': 'Schema design',
  'skills.item.postprocessing': 'Deterministic post-processing',
  'skills.item.logging': 'Structured logging',
  'skills.item.monitoring': 'Monitoring',
  'skills.item.troubleshooting': 'Production troubleshooting',
  'skills.item.hexagonal': 'Hexagonal architecture',
  'skills.item.microservices': 'Microservices',
  'skills.item.codereview': 'Code review',

  // Education
  'section.education': 'Education',
  'education.degree': 'Degree in Computer Engineering (Software)',
  'education.university': 'Universitat Politècnica de Catalunya (UPC)',
  'education.when': 'Sep 2021 – Jun 2025',
  'education.thesis.label': 'Thesis:',
  'education.thesis.pdf': 'PDF',
  'education.thesis': 'Download PDF',
  'education.thesis.title': 'Optimization of claims management driven by Artificial Intelligence.',

  // Thesis Abstract
  'thesis.abstract.title': 'Abstract',
  'thesis.abstract.text': 'This Final Degree Project corresponds to the Computer Engineering degree at Universitat Politècnica de Catalunya. The project involved the development of a technological solution based on <strong>generative artificial intelligence</strong>, capable of generating concise and complete summaries of a claim’s status in real time (including <strong>text 📝, images 🖼️, videos 🎥 and PDFs 📄</strong>). This tool has enabled Cleverea’s agents to efficiently understand each case’s situation, improving both internal productivity and customer satisfaction.',

  // GitHub
  'section.github': 'GitHub Activity',
  'github.subtitle': 'Starting to introduce my university and open source contributions coding activity',
  'github.activity': 'GitHub Activity',
  'github.languages': 'Top Languages',
  'github.languages.desc': 'Most used',
  'github.streak': 'Contribution Streak',
  'github.streak.desc': 'Keep the flame alive',
  'github.view': 'View Full GitHub Profile',

  // Contact
  'section.contact': 'Contact',
  'contact.or': 'or',
  'contact.opportunities': 'Always happy to talk about backend, production AI or an interesting engineering problem.',
} as const;

export type TranslationKey = keyof typeof en;

const es: Record<TranslationKey, string> = {
  // Metadata
  'meta.title': 'Andreu Sabater López — Ingeniero de Software | IA aplicada y sistemas LLM',
  'meta.description': 'Ingeniero de software en Barcelona que construye sistemas de IA y LLM en producción: ingeniería backend, procesamiento asíncrono, Kubernetes y fiabilidad.',

  // Accessibility
  'a11y.skip': 'Saltar al contenido',
  'a11y.theme': 'Cambiar modo oscuro',
  'a11y.language': 'Cambiar idioma',
  'a11y.nav': 'Navegación principal',
  'a11y.avatar': 'Retrato de Andreu Sabater López',

  // Navigation
  'nav.projects': 'Proyectos',
  'nav.experience': 'Experiencia',
  'nav.skills': 'Habilidades',
  'nav.github': 'GitHub',
  'nav.contact': 'Contacto',

  // Hero
  'hero.role': 'Ingeniero de Software · IA aplicada y sistemas LLM',
  'hero.status': 'Actualmente en Emburse · Barcelona, España',
  'hero.description': 'Me centro en {llm}, {backend} y {reliability}. Me gusta hacerme cargo de sistemas complejos de principio a fin: desde la arquitectura y el despliegue hasta la observabilidad y cómo se comportan en el producto.',
  'hero.hl.llm': 'sistemas de IA y LLM en producción',
  'hero.hl.backend': 'ingeniería backend',
  'hero.hl.reliability': 'fiabilidad',
  'hero.growth': 'Sigo creciendo, no solo a nivel técnico, sino también asumiendo más responsabilidad, colaborando, tomando decisiones y entendiendo el producto y el negocio que hay detrás del código.',
  'hero.contact': 'Contáctame',
  'hero.resume': 'CV',

  // Stats
  'stats.years': 'Años de experiencia',
  'stats.technologies': 'Tecnologías',
  'stats.commits': 'Commits este año',

  // Projects
  'section.projects': 'Proyectos destacados',
  'project.featured': 'Destacado',
  'project.llm.context': 'Emburse · 2026',
  'project.llm.scale': '+1M peticiones/día',
  'project.llm.title': 'Migración de una plataforma LLM en producción',
  'project.llm.subtitle': 'De AWS Lambda/Chalice a FastAPI sobre Kubernetes',
  'project.llm.summary': 'Migración de un servicio de inteligencia documental basado en LLMs, en producción y con más de 1 millón de peticiones diarias, de AWS Lambda/Chalice a FastAPI sobre Kubernetes. Diseñé e implementé gran parte de la nueva API y del runtime de workers asíncronos, el enrutado gradual del tráfico, el fallback seguro, el autoescalado y la observabilidad, manteniendo estable el contrato del servicio.',
  'project.llm.hl1.title': 'Contrato estable',
  'project.llm.hl1.text': 'Los clientes siguen usando la misma API. El punto de entrada en Lambda decide dónde se ejecuta cada trabajo asíncrono.',
  'project.llm.hl2.title': 'Despliegue gradual',
  'project.llm.hl2.text': 'Enrutado a EKS por porcentaje de tráfico mediante feature flags, con fallback a la cola de Lambda.',
  'project.llm.hl3.title': 'Workers elásticos',
  'project.llm.hl3.text': 'FastAPI encola los trabajos en SQS y KEDA escala los pods de workers según la profundidad de la cola.',
  'project.llm.hl4.title': 'Observable desde el diseño',
  'project.llm.hl4.text': 'Métricas, logs y trazas en ambos pipelines para comparar su comportamiento antes de mover más tráfico.',
  'project.llm.image.alt': 'Diagrama de arquitectura. API Gateway envía las peticiones a un punto de entrada en AWS Lambda. Las peticiones síncronas se procesan en Lambda. Las asíncronas siguen el pipeline existente de Lambda (cola SQS, worker Lambda, transcripción con LLM) o, si la feature flag lo indica, el nuevo pipeline en EKS (FastAPI, cola SQS, pods de workers escalados con KEDA, transcripción con LLM), con fallback a la cola de Lambda si EKS no las acepta. Ambos pipelines comparten almacenamiento en S3 y DynamoDB y se observan mediante métricas, logs y trazas.',
  'project.llm.image.caption': 'Arquitectura general durante el despliegue',
  'project.llm.image.open': 'Ver a tamaño completo',
  'project.llm.details': 'Arquitectura y mi papel',
  'project.llm.challenge.title': 'El reto',
  'project.llm.challenge.text': 'El servicio extrae datos estructurados de tickets, facturas y documentos de viaje mediante un pipeline basado en LLMs. Su procesamiento asíncrono se ejecutaba en AWS Lambda/Chalice. El objetivo era llevar ese procesamiento a un runtime basado en Kubernetes sin romper las integraciones existentes ni poner en riesgo el tráfico de producción.',
  'project.llm.how.title': 'Cómo funciona',
  'project.llm.how.1': 'API Gateway sigue enrutando al punto de entrada existente en Lambda, y las peticiones síncronas se quedan en Lambda.',
  'project.llm.how.2': 'Para las peticiones asíncronas, una feature flag decide, por porcentaje de tráfico, si el trabajo se queda en la cola de Lambda o se reenvía a FastAPI en EKS.',
  'project.llm.how.3': 'FastAPI encola el trabajo en su propia cola SQS. Los pods de workers lo consumen y ejecutan la transcripción con el LLM, y KEDA los escala según la profundidad de la cola.',
  'project.llm.how.4': 'Si EKS no acepta una petición reenviada, esta vuelve a la cola de Lambda, de modo que un problema en el despliegue nunca bloquea el procesamiento.',
  'project.llm.how.5': 'Ambos pipelines comparten S3 (documentos y resultados) y DynamoDB (metadatos y estado de los trabajos), así que los clientes leen los resultados igual sin importar dónde se haya ejecutado el trabajo.',
  'project.llm.role.title': 'Mi papel',
  'project.llm.role.text': 'Fue un trabajo de equipo. Lideré e implementé gran parte: la nueva API en FastAPI y el runtime de workers asíncronos, la infraestructura de despliegue, el enrutado con feature flags y fallback seguro, el autoescalado con KEDA y la observabilidad con la que validamos cada paso del despliegue.',

  // Experience
  'section.experience': 'Experiencia',
  'experience.emburse.role': 'Ingeniero de Software',
  'experience.emburse.when': 'dic. 2025 – actualidad',
  'experience.emburse.location': 'Barcelona',
  'experience.emburse.desc1': 'Desarrollo y opero en producción un servicio de inteligencia documental que extrae datos estructurados de tickets, facturas y documentos de viaje con LLMs y postprocesado determinista.',
  'experience.emburse.desc2': 'Lideré gran parte de la migración de AWS Lambda/Chalice a FastAPI sobre Kubernetes: workers asíncronos, infraestructura de despliegue y un despliegue gradual en producción.',
  'experience.emburse.desc3': 'Mejoro la calidad de la extracción mediante diseño de prompts, evolución de esquemas y postprocesado para distintos tipos de documento y casos de uso.',
  'experience.emburse.desc4': 'Refuerzo la fiabilidad con métricas de OpenTelemetry, dashboards en Grafana, logging estructurado y resolución de incidencias en producción.',
  'experience.emburse.desc5': 'Trabajo con Producto y con otros ingenieros para definir requisitos, tomar decisiones técnicas y revisar cambios.',
  'experience.cleverea.role': 'Ingeniero Backend',
  'experience.cleverea.when': 'sep. 2024 – dic. 2025',
  'experience.cleverea.location': 'Barcelona',
  'experience.cleverea.desc1': 'Desarrollé y mantuve servicios en Python/Django, APIs REST e integraciones con servicios externos e internos, siguiendo una arquitectura de microservicios y hexagonal.',
  'experience.cleverea.desc2': 'Lideré la integración de IA generativa (OpenAI, LangChain, Twelve Labs) para resumir contextos extensos y analizar contenido multimodal.',
  'experience.cleverea.desc3': 'Trabajé con CI/CD, TDD, revisiones de código, monitorización y resolución de incidencias.',

  // Skills
  'section.skills': 'Habilidades',
  'skills.subtitle': 'Las tecnologías y prácticas con las que trabajo en el día a día.',
  'skills.group.backend': 'Backend',
  'skills.group.ai': 'IA / LLM',
  'skills.group.cloud': 'Cloud y plataforma',
  'skills.group.observability': 'Observabilidad y fiabilidad',
  'skills.group.databases': 'Bases de datos',
  'skills.practices': 'Prácticas',
  'skills.other': 'También he trabajado con',
  'skills.item.rest': 'APIs REST',
  'skills.item.async': 'Procesamiento asíncrono',
  'skills.item.llm': 'Integración de LLMs',
  'skills.item.prompt': 'Diseño de prompts',
  'skills.item.extraction': 'Extracción estructurada',
  'skills.item.schema': 'Diseño de esquemas',
  'skills.item.postprocessing': 'Postprocesado determinista',
  'skills.item.logging': 'Logging estructurado',
  'skills.item.monitoring': 'Monitorización',
  'skills.item.troubleshooting': 'Resolución de incidencias en producción',
  'skills.item.hexagonal': 'Arquitectura hexagonal',
  'skills.item.microservices': 'Microservicios',
  'skills.item.codereview': 'Revisión de código',

  // Education
  'section.education': 'Educación',
  'education.degree': 'Grado en Ingeniería Informática (Software)',
  'education.university': 'Universitat Politècnica de Catalunya (UPC)',
  'education.when': 'sep. 2021 – jun. 2025',
  'education.thesis.label': 'TFG:',
  'education.thesis.pdf': 'PDF',
  'education.thesis': 'Descarga el PDF',
  'education.thesis.title': 'Optimización de la gestión de siniestros impulsada por Inteligencia Artificial.',

  // Thesis Abstract
  'thesis.abstract.title': 'Resumen',
  'thesis.abstract.text': 'Este Trabajo de Fin de Grado corresponde al grado en Ingeniería Informática de la Facultad de Informática de Barcelona en la Universitat Politècnica de Catalunya. En el proyecto se ha desarrollado una solución tecnológica basada en <strong>inteligencia artificial generativa</strong>, capaz de generar resúmenes concisos pero completos del estado de un siniestro en tiempo real (incluyendo <strong>texto 📝, imágenes 🖼️, vídeos 🎥 y PDFs 📄</strong>). Esta herramienta ha permitido a los agentes de Cleverea comprender de forma eficiente la situación de cada caso, mejorando tanto la productividad interna como la satisfacción de los clientes.',

  // GitHub
  'section.github': 'Actividad en GitHub',
  'github.subtitle': 'Empezando a introducir mi actividad de código de contribuciones universitarias y de código abierto',
  'github.activity': 'Actividad en GitHub',
  'github.languages': 'Lenguajes Principales',
  'github.languages.desc': 'Más usados',
  'github.streak': 'Racha de Contribuciones',
  'github.streak.desc': 'Mantén la llama viva',
  'github.view': 'Ver Perfil Completo de GitHub',

  // Contact
  'section.contact': 'Contacto',
  'contact.or': 'o',
  'contact.opportunities': 'Siempre encantado de hablar de backend, IA en producción o de un buen problema de ingeniería.',
};

const ca: Record<TranslationKey, string> = {
  // Metadata
  'meta.title': 'Andreu Sabater López — Enginyer de Software | IA aplicada i sistemes LLM',
  'meta.description': 'Enginyer de software a Barcelona que construeix sistemes d\'IA i LLM en producció: enginyeria backend, processament asíncron, Kubernetes i fiabilitat.',

  // Accessibility
  'a11y.skip': 'Salta al contingut',
  'a11y.theme': 'Canvia el mode fosc',
  'a11y.language': 'Canvia l\'idioma',
  'a11y.nav': 'Navegació principal',
  'a11y.avatar': 'Retrat de l\'Andreu Sabater López',

  // Navigation
  'nav.projects': 'Projectes',
  'nav.experience': 'Experiència',
  'nav.skills': 'Habilitats',
  'nav.github': 'GitHub',
  'nav.contact': 'Contacte',

  // Hero
  'hero.role': 'Enginyer de Software · IA aplicada i sistemes LLM',
  'hero.status': 'Actualment a Emburse · Barcelona, Espanya',
  'hero.description': 'Em centro en {llm}, {backend} i {reliability}. M\'agrada fer-me càrrec de sistemes complexos de cap a cap: des de l\'arquitectura i el desplegament fins a l\'observabilitat i com es comporten dins del producte.',
  'hero.hl.llm': 'sistemes d\'IA i LLM en producció',
  'hero.hl.backend': 'enginyeria backend',
  'hero.hl.reliability': 'fiabilitat',
  'hero.growth': 'Continuo creixent, no només a nivell tècnic, sinó també assumint més responsabilitat, col·laborant, prenent decisions i entenent el producte i el negoci que hi ha darrere del codi.',
  'hero.contact': 'Contacta\'m',
  'hero.resume': 'CV',

  // Stats
  'stats.years': 'Anys d\'experiència',
  'stats.technologies': 'Tecnologies',
  'stats.commits': 'Commits aquest any',

  // Projects
  'section.projects': 'Projectes destacats',
  'project.featured': 'Destacat',
  'project.llm.context': 'Emburse · 2026',
  'project.llm.scale': '+1M peticions/dia',
  'project.llm.title': 'Migració d\'una plataforma LLM en producció',
  'project.llm.subtitle': 'D\'AWS Lambda/Chalice a FastAPI sobre Kubernetes',
  'project.llm.summary': 'Migració d\'un servei d\'intel·ligència documental basat en LLMs, en producció i amb més d\'1 milió de peticions diàries, d\'AWS Lambda/Chalice a FastAPI sobre Kubernetes. Vaig dissenyar i implementar bona part de la nova API i del runtime de workers asíncrons, l\'enrutament gradual del trànsit, el fallback segur, l\'autoescalat i l\'observabilitat, mantenint estable el contracte del servei.',
  'project.llm.hl1.title': 'Contracte estable',
  'project.llm.hl1.text': 'Els clients continuen fent servir la mateixa API. El punt d\'entrada a Lambda decideix on s\'executa cada feina asíncrona.',
  'project.llm.hl2.title': 'Desplegament gradual',
  'project.llm.hl2.text': 'Enrutament a EKS per percentatge de trànsit amb feature flags, amb fallback a la cua de Lambda.',
  'project.llm.hl3.title': 'Workers elàstics',
  'project.llm.hl3.text': 'FastAPI encua les feines a SQS i KEDA escala els pods de workers segons la profunditat de la cua.',
  'project.llm.hl4.title': 'Observable des del disseny',
  'project.llm.hl4.text': 'Mètriques, logs i traces als dos pipelines per comparar-ne el comportament abans de moure-hi més trànsit.',
  'project.llm.image.alt': 'Diagrama d\'arquitectura. API Gateway envia les peticions a un punt d\'entrada a AWS Lambda. Les peticions síncrones es processen a Lambda. Les asíncrones segueixen el pipeline existent de Lambda (cua SQS, worker Lambda, transcripció amb LLM) o, si la feature flag ho indica, el nou pipeline a EKS (FastAPI, cua SQS, pods de workers escalats amb KEDA, transcripció amb LLM), amb fallback a la cua de Lambda si EKS no les accepta. Tots dos pipelines comparteixen emmagatzematge a S3 i DynamoDB i s\'observen amb mètriques, logs i traces.',
  'project.llm.image.caption': 'Arquitectura general durant el desplegament',
  'project.llm.image.open': 'Obre a mida completa',
  'project.llm.details': 'Arquitectura i el meu paper',
  'project.llm.challenge.title': 'El repte',
  'project.llm.challenge.text': 'El servei extreu dades estructurades de tiquets, factures i documents de viatge amb un pipeline basat en LLMs. El seu processament asíncron s\'executava a AWS Lambda/Chalice. L\'objectiu era portar aquest processament a un runtime basat en Kubernetes sense trencar les integracions existents ni posar en risc el trànsit de producció.',
  'project.llm.how.title': 'Com funciona',
  'project.llm.how.1': 'API Gateway continua enrutant al punt d\'entrada existent a Lambda, i les peticions síncrones es queden a Lambda.',
  'project.llm.how.2': 'Per a les peticions asíncrones, una feature flag decideix, per percentatge de trànsit, si la feina es queda a la cua de Lambda o es reenvia a FastAPI a EKS.',
  'project.llm.how.3': 'FastAPI encua la feina a la seva pròpia cua SQS. Els pods de workers la consumeixen i executen la transcripció amb l\'LLM, i KEDA els escala segons la profunditat de la cua.',
  'project.llm.how.4': 'Si EKS no accepta una petició reenviada, aquesta torna a la cua de Lambda, de manera que un problema en el desplegament mai no bloqueja el processament.',
  'project.llm.how.5': 'Tots dos pipelines comparteixen S3 (documents i resultats) i DynamoDB (metadades i estat de les feines), així que els clients llegeixen els resultats igual sigui on sigui que s\'hagi executat la feina.',
  'project.llm.role.title': 'El meu paper',
  'project.llm.role.text': 'Va ser una feina d\'equip. Vaig liderar i implementar bona part: la nova API amb FastAPI i el runtime de workers asíncrons, la infraestructura de desplegament, l\'enrutament amb feature flags i fallback segur, l\'autoescalat amb KEDA i l\'observabilitat amb què vam validar cada pas del desplegament.',

  // Experience
  'section.experience': 'Experiència',
  'experience.emburse.role': 'Enginyer de Software',
  'experience.emburse.when': 'des. 2025 – actualitat',
  'experience.emburse.location': 'Barcelona',
  'experience.emburse.desc1': 'Desenvolupo i opero en producció un servei d\'intel·ligència documental que extreu dades estructurades de tiquets, factures i documents de viatge amb LLMs i postprocessament determinista.',
  'experience.emburse.desc2': 'Vaig liderar bona part de la migració d\'AWS Lambda/Chalice a FastAPI sobre Kubernetes: workers asíncrons, infraestructura de desplegament i un desplegament gradual a producció.',
  'experience.emburse.desc3': 'Milloro la qualitat de l\'extracció amb disseny de prompts, evolució d\'esquemes i postprocessament per a diferents tipus de document i casos d\'ús.',
  'experience.emburse.desc4': 'Reforço la fiabilitat amb mètriques d\'OpenTelemetry, dashboards a Grafana, logging estructurat i resolució d\'incidències a producció.',
  'experience.emburse.desc5': 'Treballo amb Producte i amb altres enginyers per definir requisits, prendre decisions tècniques i revisar canvis.',
  'experience.cleverea.role': 'Enginyer Backend',
  'experience.cleverea.when': 'set. 2024 – des. 2025',
  'experience.cleverea.location': 'Barcelona',
  'experience.cleverea.desc1': 'Vaig desenvolupar i mantenir serveis en Python/Django, APIs REST i integracions amb serveis externs i interns, seguint una arquitectura de microserveis i hexagonal.',
  'experience.cleverea.desc2': 'Vaig liderar la integració d\'IA generativa (OpenAI, LangChain, Twelve Labs) per resumir contextos extensos i analitzar contingut multimodal.',
  'experience.cleverea.desc3': 'Vaig treballar amb CI/CD, TDD, revisions de codi, monitoratge i resolució d\'incidències.',

  // Skills
  'section.skills': 'Habilitats',
  'skills.subtitle': 'Les tecnologies i pràctiques amb què treballo dia a dia.',
  'skills.group.backend': 'Backend',
  'skills.group.ai': 'IA / LLM',
  'skills.group.cloud': 'Cloud i plataforma',
  'skills.group.observability': 'Observabilitat i fiabilitat',
  'skills.group.databases': 'Bases de dades',
  'skills.practices': 'Pràctiques',
  'skills.other': 'També he treballat amb',
  'skills.item.rest': 'APIs REST',
  'skills.item.async': 'Processament asíncron',
  'skills.item.llm': 'Integració d\'LLMs',
  'skills.item.prompt': 'Disseny de prompts',
  'skills.item.extraction': 'Extracció estructurada',
  'skills.item.schema': 'Disseny d\'esquemes',
  'skills.item.postprocessing': 'Postprocessament determinista',
  'skills.item.logging': 'Logging estructurat',
  'skills.item.monitoring': 'Monitoratge',
  'skills.item.troubleshooting': 'Resolució d\'incidències a producció',
  'skills.item.hexagonal': 'Arquitectura hexagonal',
  'skills.item.microservices': 'Microserveis',
  'skills.item.codereview': 'Revisió de codi',

  // Education
  'section.education': 'Educació',
  'education.degree': 'Grau en Enginyeria Informàtica (Software)',
  'education.university': 'Universitat Politècnica de Catalunya (UPC)',
  'education.when': 'set. 2021 – juny 2025',
  'education.thesis.label': 'TFG:',
  'education.thesis.pdf': 'PDF',
  'education.thesis': 'Descarrega el PDF',
  'education.thesis.title': 'Optimització de la gestió de sinistres impulsada per Intel·ligència Artificial.',

  // Thesis Abstract
  'thesis.abstract.title': 'Resum',
  'thesis.abstract.text': 'Aquest Treball de Final d’Estudis, correspon al grau d’Enginyeria Informàtica de la Facultat d’Informàtica de Barcelona a la Universitat Politècnica de Catalunya. En el projecte s’ha desenvolupat una solució tecnològica basada en <strong>intel·ligència artificial generativa</strong> capaç de generar resums concisos però complets de l’estat d’un sinistre en temps real (incloent <strong>text 📝, imatges 🖼️, vídeos 🎥 i PDFs 📄</strong>). Aquesta eina ha permès als agents de Cleverea comprendre de manera eficient la situació de cada cas, millorant tant la productivitat interna com la satisfacció dels clients.',

  // GitHub
  'section.github': 'Activitat a GitHub',
  'github.subtitle': 'Començant a introduir la meva activitat de codi de contribucions universitàries i de codi obert',
  'github.activity': 'Activitat a GitHub',
  'github.languages': 'Llenguatges Principals',
  'github.languages.desc': 'Més utilitzats',
  'github.streak': 'Ratxa de Contribucions',
  'github.streak.desc': 'Manté la flama viva',
  'github.view': 'Veure Perfil Complet de GitHub',

  // Contact
  'section.contact': 'Contacte',
  'contact.or': 'o',
  'contact.opportunities': 'Sempre m\'agrada parlar de backend, d\'IA en producció o d\'un bon problema d\'enginyeria.',
};

export const translations: Record<Lang, Record<TranslationKey, string>> = { en, es, ca };

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in translations) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: TranslationKey): string {
    return translations[lang][key] || translations[defaultLang][key];
  };
}

/** Root path of a language's page, e.g. `/` for English and `/es/` for Spanish. */
export function langPath(lang: Lang): string {
  return lang === defaultLang ? '/' : `/${lang}/`;
}

/** Splits text like "I focus on {llm} and {backend}" into plain and placeholder parts. */
export function splitPlaceholders(text: string): { text: string; key?: string }[] {
  return text.split(/(\{\w+\})/).filter(Boolean).map((part) => {
    const match = part.match(/^\{(\w+)\}$/);
    return match ? { text: part, key: match[1] } : { text: part };
  });
}
