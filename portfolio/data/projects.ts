import type { Bi, Lang } from "@/lib/i18n"

/**
 * Fichas de proyecto. Los hechos y las cifras son los mismos del CV
 * (github.com/Sanntinat/cv, datos/cv.yaml) y salen de repos y PRs: si algo
 * cambia allá, se cambia acá. Nada de lo que está acá es de relleno.
 */

export type Shot = {
  src: string
  /** Tamaño real, para mostrarla entera en la ficha. */
  w: number
  h: number
  alt: Bi
  caption: Bi
  /** Diagramas y capturas con texto chico se muestran enteros, sin recorte. */
  fit?: "cover" | "contain"
}

/** Esquema por capas para los proyectos sin capturas publicadas. */
export type Schematic = { title: Bi; nodes: Bi[] }[]

type ProjectData = {
  slug: string
  title: Bi
  context: Bi
  summary: Bi
  from: string // AAAA-MM
  to: string | "present"
  tech: string[]
  github: string | null
  /** Demo pública, si la hay. */
  demo?: string | null
  shots: Shot[]
  schematic?: Schematic
  highlights: Bi[]
  architecture: Bi[]
  results?: { what: Bi; value: Bi }[]
}

export type Project = {
  slug: string
  title: string
  context: string
  summary: string
  from: string
  to: string | "present"
  tech: string[]
  github: string | null
  demo: string | null
  shots: { src: string; w: number; h: number; alt: string; caption: string; fit: "cover" | "contain" }[]
  schematic?: { title: string; nodes: string[] }[]
  highlights: string[]
  architecture: string[]
  results: { what: string; value: string }[]
}

const b = (es: string, en: string): Bi => ({ es, en })

const data: ProjectData[] = [
  {
    slug: "soc-assistant",
    title: b("SOC Assistant", "SOC Assistant"),
    context: b("Proyecto personal · demo online", "Personal project · live demo"),
    summary: b(
      "Analizador de logs serverless en AWS que detecta ataques en logs de SSH, MikroTik, nginx y CloudTrail, explica cada línea sospechosa y une las alertas en incidentes.",
      "Serverless log analyzer on AWS that detects attacks in SSH, MikroTik, nginx and CloudTrail logs, explains every suspicious line and links alerts into incidents."
    ),
    from: "2026-12",
    to: "present",
    tech: [
      "Go",
      "React 19",
      "TypeScript",
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "S3",
      "CloudFront",
      "Amazon Bedrock",
      "Terraform",
      "GitHub Actions",
    ],
    github: null,
    demo: "https://d36hetk75vxhib.cloudfront.net",
    shots: [
      {
        src: "/projects/soc-assistant/decodificador.png",
        w: 1440,
        h: 900,
        alt: b(
          "Log de SSH analizado: una línea abierta campo por campo con el motivo por el que es sospechosa, y a la derecha la alerta de fuerza bruta con login exitoso y su evidencia línea por línea",
          "Analyzed SSH log: one line opened field by field with the reason it is suspicious, and on the right the brute force with successful login alert and its line-by-line evidence"
        ),
        caption: b(
          "Cualquier línea se decodifica campo por campo, y las marcadas dicen primero por qué son sospechosas.",
          "Any line can be decoded field by field, and flagged lines say first why they are suspicious."
        ),
      },
      {
        src: "/projects/soc-assistant/log-de-un-dia.png",
        w: 1440,
        h: 1000,
        alt: b(
          "Un día entero de logs de un router MikroTik: 5342 líneas, la franja de actividad en el tiempo con el tramo de las alertas marcado y un incidente con sus etapas de ATT&CK",
          "A whole day of MikroTik router logs: 5,342 lines, the activity strip over time with the alert window marked, and an incident with its ATT&CK stages"
        ),
        caption: b(
          "Un día entero de un router: la franja muestra dónde están las alertas y tres de ellas se unen en un incidente con sus etapas de ATT&CK.",
          "A whole day from a router: the strip shows where the alerts are, and three of them join into one incident with its ATT&CK stages."
        ),
        fit: "contain",
      },
      {
        src: "/projects/soc-assistant/metricas.png",
        w: 1440,
        h: 1150,
        alt: b(
          "Página de métricas con la precisión y el recall de cada regla sobre 34 logs etiquetados",
          "Metrics page with each rule's precision and recall on 34 labeled logs"
        ),
        caption: b(
          "Precisión y recall de cada regla sobre 34 logs etiquetados. La CI comprueba que no cambien sin querer.",
          "Precision and recall per rule on 34 labeled logs. CI checks they don't change by accident."
        ),
        fit: "contain",
      },
      {
        src: "/projects/soc-assistant/ejemplos.png",
        w: 1440,
        h: 900,
        alt: b(
          "Banco de ejemplos con ataques clásicos por entorno y un escáner web buscando archivos sensibles e inyección SQL",
          "Example bank with classic attacks per environment and a web scanner probing for sensitive files and SQL injection"
        ),
        caption: b(
          "El banco de ejemplos: ataques clásicos y días normales para practicar antes de mirar la respuesta.",
          "The example bank: classic attacks and normal days to practice on before looking at the answer."
        ),
        fit: "contain",
      },
    ],
    highlights: [
      b(
        "Diseñé y desplegué un analizador de logs serverless en AWS, con Go en Lambda detrás de API Gateway, DynamoDB, S3 y un front en React 19 servido por CloudFront",
        "Designed and deployed a serverless log analyzer on AWS, with Go on Lambda behind API Gateway, DynamoDB, S3 and a React 19 front end served through CloudFront"
      ),
      b(
        "Aprovisioné toda la infraestructura con Terraform y automaticé el despliegue desde GitHub Actions vía OIDC, con roles IAM de mínimo privilegio y sin claves de larga duración",
        "Provisioned all infrastructure with Terraform and automated deploys from GitHub Actions via OIDC, with least-privilege IAM roles and no long-lived keys"
      ),
      b(
        "Escribí reglas de detección para logs de SSH, MikroTik, nginx y CloudTrail mapeadas a MITRE ATT&CK, con correlación entre fuentes en incidentes con línea de tiempo",
        "Wrote detection rules for SSH, MikroTik, nginx and CloudTrail logs mapped to MITRE ATT&CK, with cross-source correlation into incident timelines"
      ),
      b(
        "Construí un asistente RAG sobre Amazon Bedrock (embeddings de Titan, S3 Vectors y Nova) que explica cada alerta citando sus fuentes",
        "Built a RAG assistant on Amazon Bedrock (Titan embeddings, S3 Vectors and Nova) that explains each alert with cited sources"
      ),
      b(
        "Limité el costo a USD 5 por mes con alertas de AWS Budgets al 80 % y una política IAM que bloquea los roles de la app al llegar al 100 %",
        "Capped cost at USD 5/month with AWS Budgets alerts at 80% and an automatic deny-all IAM policy on the app's roles at 100%"
      ),
    ],
    architecture: [
      b(
        "Front en React 19 y TypeScript (Vite) en un bucket S3 privado, servido por CloudFront con Origin Access Control",
        "React 19 and TypeScript (Vite) front end in a private S3 bucket, served by CloudFront with Origin Access Control"
      ),
      b(
        "API en Go sobre Lambda detrás de API Gateway, con límite de pedidos y validación estricta del cuerpo; resultados e historial en DynamoDB",
        "Go API on Lambda behind API Gateway, with throttling and strict body validation; results and history in DynamoDB"
      ),
      b(
        "Archivos de hasta 10 MiB: los grandes van directo del navegador a S3 con una URL prefirmada, y la Lambda los analiza y los borra",
        "Files up to 10 MiB: large ones go straight from the browser to S3 through a presigned URL, and the Lambda analyzes and deletes them"
      ),
      b(
        "RAG con Amazon Bedrock: embeddings de Titan en S3 Vectors y Nova para redactar la explicación, con el modelo detrás de una interfaz",
        "RAG on Amazon Bedrock: Titan embeddings in S3 Vectors and Nova to write the explanation, with the model behind an interface"
      ),
      b(
        "Terraform para toda la infraestructura y GitHub Actions con OIDC para probar, medir la detección y desplegar",
        "Terraform for all the infrastructure, and GitHub Actions with OIDC to test, score detection and deploy"
      ),
    ],
    results: [
      {
        what: b("Detección sobre 34 logs etiquetados", "Detection on 34 labeled logs"),
        value: b("80 % de precisión · 90 % de recall", "80% precision · 90% recall"),
      },
      {
        what: b("Log de 10 MiB (unas 100.000 líneas)", "10 MiB log (about 100,000 lines)"),
        value: b("Analizado en menos de 100 ms", "Analyzed in under 100 ms"),
      },
      {
        what: b("Tope de gasto en AWS", "AWS spending cap"),
        value: b("USD 5 por mes, con corte automático", "USD 5/month, with automatic cutoff"),
      },
    ],
  },
  {
    slug: "tdf-share",
    title: b("tdf-share", "tdf-share"),
    context: b("Open source · Apache-2.0", "Open source · Apache-2.0"),
    summary: b(
      "Archivos compartidos que se protegen solos: cada archivo se cifra con OpenTDF y lleva adentro su política de acceso, y un clasificador sugiere qué tan sensible es.",
      "File sharing where every file protects itself: each one is encrypted with OpenTDF and carries its own access policy, and a classifier suggests how sensitive it is."
    ),
    from: "2026-12",
    to: "present",
    tech: ["Go", "React 19", "TypeScript", "OpenTDF", "Keycloak", "OpenID Connect", "PostgreSQL", "Docker", "Ollama", "Terraform", "GitHub Actions"],
    github: "https://github.com/Sanntinat/tdf-share",
    shots: [
      {
        src: "/projects/tdf-share/clasificacion.png",
        w: 1440,
        h: 1125,
        alt: b(
          "Subida de un contrato: el clasificador lo califica como confidencial por un CUIT y una marca de confidencialidad, y la usuaria elige el departamento que puede abrirlo",
          "Uploading a contract: the classifier rates it confidential because of a tax ID and a confidentiality marking, and the user picks the department that can open it"
        ),
        caption: b(
          "Al subir un contrato, el clasificador lo califica como confidencial y explica por qué. El nivel se puede subir, nunca bajar.",
          "When a contract is uploaded, the classifier rates it confidential and says why. The level can go up, never down."
        ),
      },
      {
        src: "/projects/tdf-share/biblioteca.png",
        w: 1440,
        h: 1296,
        alt: b(
          "La biblioteca de alice con sus archivos, el nivel de cada uno y quién puede abrirlo",
          "alice's library with her files, each one's level and who can open it"
        ),
        caption: b(
          "La biblioteca: cada archivo con su nivel, quién puede abrirlo y el .tdf cifrado para descargar.",
          "The library: each file with its level, who can open it and the encrypted .tdf to download."
        ),
        fit: "contain",
      },
    ],
    highlights: [
      b(
        "Construí un sistema autoalojado para compartir archivos cifrados con OpenTDF, Keycloak (OpenID Connect) y un backend en Go, que se levanta con un solo docker compose",
        "Built self-hosted encrypted file sharing on OpenTDF, Keycloak (OpenID Connect) and a Go backend, started with a single docker compose up"
      ),
      b(
        "Hice que el backend use el token de cada persona para cifrar, abrir y listar, así la decisión la toma la plataforma y el registro nombra a quien lo pidió",
        "Made the backend use each person's own token to encrypt, open and list files, so the platform makes the decision and the log names who asked"
      ),
      b(
        "Desarrollé un clasificador de documentos por reglas (Luhn, CUIT, CBU) con un LLM opcional (Ollama, OpenAI o Anthropic) que puede subir la sensibilidad pero nunca bajarla",
        "Developed a document classifier with rules (Luhn, CUIT, CBU) and an optional LLM (Ollama, OpenAI-compatible or Anthropic) that can raise sensitivity but never lower it"
      ),
      b(
        "Escribí Terraform para AWS (EC2 Graviton) y Oracle Cloud y workflows de GitHub Actions para desplegar, mover el sitio entre nubes y hacer backups cifrados a S3",
        "Wrote Terraform for AWS (Graviton EC2) and Oracle Cloud plus GitHub Actions workflows to deploy, move the site between clouds and run encrypted backups to S3"
      ),
    ],
    architecture: [
      b(
        "Backend en Go y front en React 19; inicio de sesión con Keycloak (OpenID Connect con PKCE)",
        "Go backend and React 19 front end; sign-in through Keycloak (OpenID Connect with PKCE)"
      ),
      b(
        "OpenTDF decide el acceso con dos atributos, nivel y departamentos, mapeados a los grupos de Keycloak por un comando de setup",
        "OpenTDF decides access with two attributes, level and departments, mapped to Keycloak groups by a setup command"
      ),
      b(
        "Clasificador por reglas con un LLM opcional detrás de una interfaz; si el modelo no responde, responden las reglas",
        "Rule-based classifier with an optional LLM behind an interface; if the model is down, the rules still answer"
      ),
      b(
        "Docker Compose con imágenes multi-arquitectura, Caddy con HTTPS automático y backups cifrados con age",
        "Docker Compose with multi-arch images, Caddy with automatic HTTPS and backups encrypted with age"
      ),
    ],
  },
  {
    slug: "onestock",
    title: b("OneStock", "OneStock"),
    context: b("Proyecto final de carrera · equipo de 4", "Final-year capstone · team of 4"),
    summary: b(
      "Plataforma multiempresa de stock, pedidos y envíos para tiendas online, sincronizada con Shopify, Tiendanube y Mercado Libre.",
      "Multi-tenant platform for stock, orders and shipping for online stores, synced with Shopify, Tiendanube and Mercado Libre."
    ),
    from: "2026-03",
    to: "present",
    tech: ["Ruby on Rails 8", "PostgreSQL", "React 19", "TypeScript", "MUI", "TanStack Query", "RSpec"],
    github: "https://github.com/proyectoFinalFRLP",
    shots: [
      {
        src: "/projects/onestock/panel.png",
        w: 1520,
        h: 690,
        alt: b(
          "Panel de operación de OneStock con envíos activos, órdenes pendientes, unidades en stock, alertas de inventario y las últimas órdenes y envíos",
          "OneStock operations dashboard with active shipments, pending orders, units in stock, inventory alerts and the latest orders and shipments"
        ),
        caption: b(
          "El panel de operación de la empresa de demo: envíos activos, órdenes pendientes, stock y alertas.",
          "The demo company's operations dashboard: active shipments, pending orders, stock and alerts."
        ),
      },
      {
        src: "/projects/onestock/detalle-orden.png",
        w: 1520,
        h: 690,
        alt: b(
          "Detalle de una orden con sus líneas, el ciclo de vida del envío, la bitácora del operador logístico y los datos del envío",
          "Order detail with its lines, the shipment lifecycle, the courier log and the shipment data"
        ),
        caption: b(
          "Detalle de una orden con el ciclo de vida del envío y la bitácora del operador logístico. Los datos del cliente están desenfocados.",
          "An order's detail with the shipment lifecycle and the courier log. The customer's data is blurred."
        ),
      },
      {
        src: "/projects/onestock/nueva-orden.png",
        w: 1520,
        h: 690,
        alt: b(
          "Primer paso del asistente de pedido manual, con los datos del cliente y la carga de productos",
          "First step of the manual order wizard, with the customer's data and product entry"
        ),
        caption: b(
          "Paso 1 de 3 del asistente de pedido manual: cliente y productos.",
          "Step 1 of 3 of the manual order wizard: customer and products."
        ),
      },
      {
        src: "/projects/onestock/envios.png",
        w: 1520,
        h: 690,
        alt: b(
          "Listado de envíos con pestañas por estado, operador logístico, número de seguimiento, costo y estado",
          "Shipments list with status tabs, courier, tracking number, cost and status"
        ),
        caption: b(
          "Los envíos de la empresa por estado, con el seguimiento y el costo de cada operador.",
          "The company's shipments by status, with each courier's tracking and cost."
        ),
      },
    ],
    schematic: [
      {
        title: b("Canales", "Channels"),
        nodes: [b("Shopify", "Shopify"), b("Tiendanube", "Tiendanube"), b("Mercado Libre", "Mercado Libre")],
      },
      {
        title: b("API · Rails 8", "API · Rails 8"),
        nodes: [
          b("Pedidos y envíos", "Orders and shipments"),
          b("Productos y stock", "Products and stock"),
          b("Webhooks entrantes", "Incoming webhooks"),
        ],
      },
      {
        title: b("Trabajos en segundo plano", "Background jobs"),
        nodes: [
          b("Sincronizar stock", "Sync stock"),
          b("Seguimiento OCA · Andreani", "OCA · Andreani tracking"),
          b("Reintentos de eventos", "Event retries"),
        ],
      },
      {
        title: b("Datos · Web", "Data · Web"),
        nodes: [b("PostgreSQL", "PostgreSQL"), b("React 19 + TypeScript", "React 19 + TypeScript")],
      },
    ],
    highlights: [
      b(
        "Construí el dominio de pedidos y envíos de la plataforma en Ruby on Rails 8 y PostgreSQL: modelos, alta de pedidos para ventas fuera de línea, confirmación de despacho y eventos del envío",
        "Built the platform's orders and shipments domain in Ruby on Rails 8 and PostgreSQL: data models, order creation for offline sales, dispatch confirmation and shipment events"
      ),
      b(
        "Implementé el seguimiento de envíos de correos sin webhooks (OCA, Andreani) con jobs de polling en segundo plano, y la cotización y despacho de pedidos manuales",
        "Implemented shipment tracking for couriers without webhooks (OCA, Andreani) via background polling jobs, plus quoting and dispatch for manual orders"
      ),
      b(
        "Sumé más de 430 ejemplos de RSpec en 12 PRs de la API, con CI en GitHub Actions (RuboCop, Brakeman, bundler-audit), y revisé más de 55 PRs del equipo",
        "Added 430+ RSpec examples across 12 API pull requests with GitHub Actions CI (RuboCop, Brakeman, bundler-audit), and reviewed 55+ team pull requests"
      ),
      b(
        "Desarrollé el asistente de pedido manual en 3 pasos, el detalle y la edición de pedidos en React 19 y TypeScript con MUI, TanStack Query y Zod",
        "Developed the 3-step manual order wizard, order detail and order editing screens in React 19 and TypeScript with MUI, TanStack Query and Zod"
      ),
    ],
    architecture: [
      b(
        "API REST en Rails 8 (modo API): controladores sin lógica de negocio, casos de uso en POROs, serializers y autorización con Pundit",
        "REST API in Rails 8 (API mode): controllers without business logic, use cases in POROs, serializers and authorization with Pundit"
      ),
      b("Autenticación con Devise y JWT", "Authentication with Devise and JWT"),
      b(
        "Solid Queue para los trabajos en segundo plano: sincronizar stock con los canales, procesar webhooks y consultar el seguimiento de los correos",
        "Solid Queue for background work: syncing stock to the channels, processing webhooks and polling courier tracking"
      ),
      b(
        "Frontend en React 19 y TypeScript con MUI, TanStack Query, Zustand y React Hook Form con Zod",
        "Front end in React 19 and TypeScript with MUI, TanStack Query, Zustand and React Hook Form with Zod"
      ),
      b(
        "CI en GitHub Actions en los dos repos: lint, análisis de seguridad, pruebas y build",
        "GitHub Actions CI in both repos: lint, security analysis, tests and build"
      ),
    ],
  },
  {
    slug: "sistema-inmune",
    title: b("Sistema Inmune", "Sistema Inmune"),
    context: b(
      "Gestión Operativa y Seguridad en Redes · equipo de 4",
      "Network Operations and Security course · team of 4"
    ),
    summary: b(
      "Una red empresarial de 7 routers que se recupera sola de las fallas y bloquea un escaneo de puertos a los pocos segundos de empezar.",
      "A 7-router enterprise network that recovers from failures by itself and blocks a port scan within seconds of it starting."
    ),
    from: "2026-09",
    to: "2026-11",
    tech: ["MikroTik RouterOS", "GNS3", "BGP", "OSPF", "VRRP", "Prometheus", "Grafana", "Ansible", "Docker"],
    github: "https://github.com/Sanntinat/goys-tp4-integrador",
    shots: [
      {
        src: "/projects/sistema-inmune/tablero.png",
        w: 1488,
        h: 729,
        alt: b(
          "Tablero de Grafana con el ping a los dos proveedores, la latencia, los segundos sin respuesta y el estado de las sesiones BGP",
          "Grafana dashboard with ping to both providers, latency, seconds without reply and BGP session state"
        ),
        caption: b(
          "El tablero en Grafana durante un corte: el ping a cada proveedor, la latencia y las sesiones BGP del borde.",
          "The Grafana dashboard during an outage: ping to each provider, latency and the edge router's BGP sessions."
        ),
      },
      {
        src: "/projects/sistema-inmune/alerta-intruso.png",
        w: 796,
        h: 540,
        alt: b(
          "Panel de alertas de Grafana con dos alertas IntrusoBloqueado en el router EDGE",
          "Grafana alerts panel with two IntrusoBloqueado alerts on the EDGE router"
        ),
        caption: b(
          "La alerta IntrusoBloqueado se dispara cuando la defensa del borde corta al atacante.",
          "The IntrusoBloqueado alert fires when the edge defense cuts the attacker off."
        ),
      },
      {
        src: "/projects/sistema-inmune/arquitectura.svg",
        w: 800,
        h: 495,
        alt: b(
          "Diagrama de arquitectura por capas: internet, borde, núcleo, distribución y acceso, con la estación de monitoreo y el intruso",
          "Layered architecture diagram: internet, edge, core, distribution and access, with the monitoring station and the intruder"
        ),
        caption: b(
          "Arquitectura: cinco capas, la estación de monitoreo y el intruso conectado del lado de un proveedor.",
          "Architecture: five layers, the monitoring station and the intruder attached on one provider's side."
        ),
        fit: "contain",
      },
      {
        src: "/projects/sistema-inmune/topologia.png",
        w: 762,
        h: 543,
        alt: b(
          "Topología en GNS3 con dos proveedores, el router de borde, dos de núcleo, dos de distribución, switches y la estación",
          "GNS3 topology with two providers, the edge router, two core routers, two distribution routers, switches and the station"
        ),
        caption: b("La topología en GNS3.", "The topology in GNS3."),
        fit: "contain",
      },
    ],
    highlights: [
      b(
        "Bloqueé escaneos de puertos entre 0,08 y 2,72 s después de iniciados con una defensa automática en el router de borde MikroTik, sin cortar BGP ni OSPF",
        "Blocked port scans within 0.08 to 2.72 s of starting with an automated detect-and-block defense on the MikroTik edge router, keeping BGP and OSPF up"
      ),
      b(
        "Lideré el borde de la red base: eBGP contra los dos proveedores, BGP autenticado con MD5 y el firewall",
        "Led the edge of the base network: eBGP to both providers, MD5-authenticated BGP and the firewall"
      ),
      b(
        "Armé el laboratorio en GNS3 y conecté la estación de monitoreo a la red",
        "Set up the GNS3 lab and connected the monitoring station to the network"
      ),
    ],
    architecture: [
      b(
        "Red jerárquica de cinco capas: internet, borde, núcleo, distribución y acceso",
        "Five-layer hierarchical network: internet, edge, core, distribution and access"
      ),
      b(
        "VRRP en distribución, OSPF área 0 con MD5 en el interior y eBGP con TCP-MD5 contra dos proveedores",
        "VRRP at distribution, OSPF area 0 with MD5 inside, and eBGP with TCP-MD5 to two providers"
      ),
      b(
        "Estación de monitoreo con Prometheus, mktxp y blackbox exporter, y tablero y alertas en Grafana",
        "Monitoring station with Prometheus, mktxp and blackbox exporter, plus a Grafana dashboard and alerts"
      ),
      b(
        "Detección y bloqueo en el router de borde, que el equipo despliega y retira con Ansible",
        "Detection and blocking on the edge router, which the team deploys and removes with Ansible"
      ),
    ],
    results: [
      {
        what: b("Escaneo de puertos (nmap, 100 puertos)", "Port scan (nmap, 100 ports)"),
        value: b("Bloqueado entre 0,08 y 2,72 s", "Blocked within 0.08 to 2.72 s"),
      },
      {
        what: b("Corte de un enlace interno", "Internal link cut"),
        value: b("La red vuelve en 1 a 10 s", "The network is back in 1 to 10 s"),
      },
      {
        what: b("Caída de un proveedor", "Provider outage"),
        value: b("Alerta en 2 s", "Alert in 2 s"),
      },
      {
        what: b("Durante el bloqueo", "While blocking"),
        value: b("BGP, OSPF y el monitoreo siguen arriba", "BGP, OSPF and monitoring stay up"),
      },
    ],
  },
  {
    slug: "eventhub",
    title: b("EventHub", "EventHub"),
    context: b(
      "Ingeniería y Calidad de Software · equipo de 6",
      "Software Quality Engineering course · team of 6"
    ),
    summary: b(
      "Aplicación web de venta de entradas, con pruebas unitarias, de integración y de punta a punta en cada push y despliegue continuo.",
      "Ticketing web app with unit, integration and end-to-end tests on every push, and continuous deployment."
    ),
    from: "2025-04",
    to: "2025-07",
    tech: ["Python", "Django", "Playwright", "GitHub Actions", "Render"],
    github: "https://github.com/maxi-lab/eventhub",
    shots: [
      {
        src: "/projects/eventhub/eventos.png",
        w: 1480,
        h: 520,
        alt: b(
          "Listado de eventos con título, descripción, fecha, estado, categoría, acciones y la estrella de favorito",
          "Event list with title, description, date, status, category, actions and the favorite star"
        ),
        caption: b(
          "El listado de eventos, con la estrella para marcar favoritos. Los eventos son datos de demo.",
          "The event list, with the star to mark favorites. The events are demo data."
        ),
      },
      {
        src: "/projects/eventhub/favoritos.png",
        w: 1480,
        h: 330,
        alt: b(
          "Listado filtrado que muestra sólo los dos eventos marcados como favoritos",
          "Filtered list showing only the two events marked as favorites"
        ),
        caption: b(
          "El filtro de favoritos, una de las partes que construí.",
          "The favorites filter, one of the parts I built."
        ),
      },
      {
        src: "/projects/eventhub/detalle.png",
        w: 1480,
        h: 720,
        alt: b(
          "Detalle de un evento con fecha, organizador, ubicación, categoría, estado y entradas vendidas",
          "Event detail with date, organizer, venue, category, status and tickets sold"
        ),
        caption: b(
          "El detalle de un evento, con las entradas vendidas.",
          "An event's detail, with the tickets sold."
        ),
      },
    ],
    schematic: [
      { title: b("Push", "Push"), nodes: [b("Rama en GitHub", "GitHub branch")] },
      {
        title: b("CI · GitHub Actions", "CI · GitHub Actions"),
        nodes: [
          b("Lint con Ruff", "Ruff lint"),
          b("Unitarias e integración", "Unit and integration"),
          b("E2E con Playwright", "Playwright E2E"),
        ],
      },
      { title: b("CD", "CD"), nodes: [b("Merge a main", "Merge to main"), b("Deploy a Render", "Deploy to Render")] },
    ],
    highlights: [
      b(
        "Automaticé el despliegue continuo a Render en GitHub Actions, condicionado a que pase la integración continua (lint, unitarias, integración y E2E)",
        "Automated continuous deployment to Render with GitHub Actions, gated on the CI pipeline (lint, unit, integration and E2E tests)"
      ),
      b(
        "Construí las solicitudes de reembolso con flujo de aprobación del organizador y los eventos favoritos en Django, con pruebas unitarias, de integración y E2E en Playwright",
        "Built ticket refund requests with an organizer approval workflow and event favorites in Django, covered by unit, integration and Playwright E2E tests"
      ),
    ],
    architecture: [
      b("Django con plantillas del servidor", "Django with server-rendered templates"),
      b(
        "CI en GitHub Actions: lint con Ruff, pruebas unitarias, de integración y E2E con Playwright",
        "GitHub Actions CI: Ruff lint, unit, integration and Playwright E2E tests"
      ),
      b(
        "CD a Render, que corre sólo después de que la CI pasa en main",
        "CD to Render, which runs only after CI passes on main"
      ),
    ],
  },
  {
    slug: "cecq",
    title: b("Turnos Odontológicos CECQ", "CECQ Dental Scheduling"),
    context: b("Seminario UTN con cliente real · equipo de 5", "University seminar with a real client · team of 5"),
    summary: b(
      "Sistema web de turnos y pacientes para un centro odontológico de Quilmes.",
      "Web appointment and patient system for a dental clinic in Quilmes."
    ),
    from: "2024-08",
    to: "2025-10",
    tech: ["Django REST Framework", "React", "PostgreSQL", "Material UI", "OAuth"],
    github: null,
    shots: [
      {
        src: "/projects/cecq/turnos.png",
        w: 1897,
        h: 966,
        alt: b(
          "Listado de turnos con filtros por fecha, paciente, agenda, odontólogo, centro y estado",
          "Appointment list with filters by date, patient, schedule, dentist, clinic and status"
        ),
        caption: b(
          "El listado de turnos, con filtros por agenda, odontólogo, centro y estado.",
          "The appointment list, filtered by schedule, dentist, clinic and status."
        ),
      },
    ],
    highlights: [
      b(
        "Desarrollé un sistema web de turnos y pacientes para un centro odontológico de Quilmes con Django REST Framework, React y PostgreSQL",
        "Developed a web appointment and patient management system for a dental clinic in Quilmes using Django REST Framework, React and PostgreSQL"
      ),
      b(
        "Implementé la autenticación de punta a punta, con login con Google (OAuth) en React y Django, cambio de contraseña y rutas protegidas por rol",
        "Implemented end-to-end authentication, including Google sign-in (OAuth) across React and Django, password change and role-based protected routes"
      ),
    ],
    architecture: [
      b("API REST con Django REST Framework y PostgreSQL", "REST API with Django REST Framework and PostgreSQL"),
      b("Frontend en React con Material UI", "Front end in React with Material UI"),
      b(
        "Login con usuario o con Google, y acciones de administración ocultas según el rol",
        "Sign-in with a password or with Google, and admin actions hidden by role"
      ),
    ],
  },
  {
    slug: "powerfit",
    title: b("PowerFit", "PowerFit"),
    context: b("Proyecto de la UTN · equipo de 4", "University project · team of 4"),
    summary: b(
      "Tienda online de un gimnasio, con suplementos, equipamiento y productos de kinesiología, integrada con el sistema que arma las rutinas de los socios.",
      "Online store for a gym, selling supplements, equipment and physiotherapy products, integrated with the system that builds members' routines."
    ),
    from: "2024-09",
    to: "2025-02",
    tech: ["Django REST Framework", "React", "Material UI", "PostgreSQL", "Docker", "GitHub Actions"],
    // El repositorio público tiene credenciales de la base en settings.py:
    // no se enlaza hasta limpiarlo.
    github: null,
    shots: [
      {
        src: "/projects/powerfit/inicio.png",
        w: 1240,
        h: 576,
        alt: b(
          "Portada de PowerFit con el buscador, la cuenta, el carrito y el mensaje de bienvenida sobre una foto de un levantamiento",
          "PowerFit home page with search, account, cart and the welcome message over a weightlifting photo"
        ),
        caption: b(
          "La portada de la tienda. Las capturas salen del video de la demo.",
          "The store's home page. The screenshots come from the demo video."
        ),
      },
      {
        src: "/projects/powerfit/busqueda.png",
        w: 1240,
        h: 576,
        alt: b(
          "Resultados de búsqueda con filtros por categoría y precio, y tarjetas de productos con su precio",
          "Search results with category and price filters, and product cards with prices"
        ),
        caption: b(
          "Búsqueda con filtros por categoría y rango de precio.",
          "Search with category and price range filters."
        ),
      },
      {
        src: "/projects/powerfit/cuenta.png",
        w: 1240,
        h: 576,
        alt: b(
          "Menú de la cuenta con Mis compras, Cambiar contraseña y Panel administrativo, y el diálogo para cambiar la contraseña",
          "Account menu with My purchases, Change password and Admin panel, and the change-password dialog"
        ),
        caption: b(
          "El menú de la cuenta y el cambio de contraseña, parte de lo que construí.",
          "The account menu and the password change, part of what I built."
        ),
      },
      {
        src: "/projects/powerfit/mis-compras.png",
        w: 1240,
        h: 576,
        alt: b(
          "Historial de compras del usuario con una compra desplegada que muestra sus productos, cantidades y subtotales",
          "The user's purchase history with one purchase expanded to show its products, quantities and subtotals"
        ),
        caption: b(
          "«Mis compras»: el historial de cada usuario, con el detalle de cada compra.",
          "“My purchases”: each user's history, with the detail of every purchase."
        ),
      },
    ],
    highlights: [
      b(
        "Construí el login, el registro y el cambio de contraseña, de las pantallas en React a la API en Django REST Framework",
        "Built sign-in, sign-up and password change, from the React screens to the Django REST Framework API"
      ),
      b(
        "Desarrollé el flujo de compra: finalizar compra, el historial de «Mis compras» y los estados de cada venta (pendiente, finalizada, cancelada), con su cancelación",
        "Developed the purchase flow: checkout, the “My purchases” history and each sale's status (pending, completed, cancelled), including cancellation"
      ),
      b(
        "Calculé la popularidad de los productos con cookies e integré la tienda con el sistema de kinesiología del gimnasio, que recomienda productos según la rutina de cada socio",
        "Computed product popularity with cookies and integrated the store with the gym's physiotherapy system, which recommends products from each member's routine"
      ),
      b(
        "Armé la imagen Docker del proyecto y el workflow de GitHub Actions que la construye",
        "Set up the project's Docker image and the GitHub Actions workflow that builds it"
      ),
    ],
    architecture: [
      b(
        "API REST en Django REST Framework con PostgreSQL, separada en apps de productos, ventas, autenticación e integración",
        "REST API in Django REST Framework with PostgreSQL, split into apps for products, sales, authentication and integration"
      ),
      b("Frontend en React con Material UI y React Router, compilado con Vite", "Front end in React with Material UI and React Router, built with Vite"),
      b(
        "Catálogo cargado con scrapers en Python (Selenium) de dos tiendas de deportes y salud",
        "Catalog loaded with Python scrapers (Selenium) from two sports and health stores"
      ),
      b("Imagen Docker construida en GitHub Actions", "Docker image built in GitHub Actions"),
    ],
  },
]

export function getProjects(lang: Lang): Project[] {
  return data.map((p) => ({
    slug: p.slug,
    title: p.title[lang],
    context: p.context[lang],
    summary: p.summary[lang],
    from: p.from,
    to: p.to,
    tech: p.tech,
    github: p.github,
    demo: p.demo ?? null,
    shots: p.shots.map((s) => ({
      src: s.src,
      w: s.w,
      h: s.h,
      alt: s.alt[lang],
      caption: s.caption[lang],
      fit: s.fit ?? "cover",
    })),
    schematic: p.schematic?.map((layer) => ({
      title: layer.title[lang],
      nodes: layer.nodes.map((n) => n[lang]),
    })),
    highlights: p.highlights.map((h) => h[lang]),
    architecture: p.architecture.map((a) => a[lang]),
    results: (p.results ?? []).map((r) => ({ what: r.what[lang], value: r.value[lang] })),
  }))
}

export const PROJECT_SLUGS = data.map((p) => p.slug)

/** "mar. 2026 – actualidad" / "Mar 2026 – present". */
export function formatPeriod(from: string, to: string, lang: Lang, present: string) {
  const fmt = (ym: string) => {
    const [y, m] = ym.split("-").map(Number)
    return new Date(Date.UTC(y, m - 1, 15)).toLocaleDateString(lang === "es" ? "es-AR" : "en-US", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    })
  }
  return `${fmt(from)} – ${to === "present" ? present : fmt(to)}`
}
