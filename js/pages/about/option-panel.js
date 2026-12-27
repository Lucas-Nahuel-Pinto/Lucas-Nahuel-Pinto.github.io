/**
 * Glass option panel: opens from the right with the copy of the chosen wheel
 * option. While it is open, choosing another option swaps the copy with a
 * short fade instead of re-sliding the panel.
 */
import { contactMailto } from '/js/lib/contact-link.js';
import { getLang, t } from '/js/lib/i18n.js';
import { collectCard, markSection } from '/js/lib/badges.js';

const PANEL_COPY = {
  es: {
    '#contacto': {
      title: 'Contactar',
      color: '#facc15',
      text: 'Elegí el canal que más te convenga.'
    },
    '#experiencia': {
      title: 'Experiencia',
      color: '#facc15',
      text:
        'Cinco años en QA, del manual a la automatización agéntica. En una consultora para una aseguradora de salud probé una plataforma de pacientes: autorizaciones de tratamientos.',
      textFull: {
        type: 'experience',
        jobs: [
          {
            tab: 'Endava',
            meta: 'QA Engineer · 4 años',
            items: [
              {
                title: 'Plataforma de pacientes',
                icon: 'patients',
                text: 'Participé en el testing de una plataforma integral para la gestión de pacientes y procesos administrativos de una aseguradora de salud.'
              },
              {
                title: 'Autorizaciones',
                icon: 'shield',
                text: 'Trabajé principalmente en los módulos de autorización prioritaria de tratamientos y medicamentos, y de asistencia al usuario para la evaluación de elegibilidad a descuentos.'
              },
              {
                title: 'Reclamos y facturación',
                icon: 'invoice',
                text: 'También participé en pruebas de funcionalidades relacionadas con verificación de seguros, reclamos, facturación y reportes financieros.'
              }
            ]
          },
          {
            tab: 'Upex',
            meta: 'Agentic QA Engineer · 1 año',
            items: [
              {
                title: 'TMS con IA',
                icon: 'aiChip',
                text: 'Trabajé en el desarrollo desde cero de un Test Management System basado en inteligencia artificial, con funcionalidades y workflows orientados al testing agéntico.'
              },
              {
                title: 'Ciclo de QA',
                icon: 'cycle',
                text: 'Participé en todas las etapas del ciclo de QA, desde el refinamiento de historias de usuario y la planificación hasta la automatización, regresión y release.'
              },
              {
                title: 'Arnés de OpenCode',
                icon: 'harness',
                text: 'Utilicé un arnés de OpenCode personalizado, compuesto por un agente principal de QA y subagentes especializados en diferentes tareas del proceso con skills especificas para cada etapa del flujo de trabajo.'
              }
            ]
          }
        ]
      }
    },
    '#metodologia': {
      title: 'Metodología',
      color: '#facc15',
      text:
        'Mi proceso de QA con agentes de IA en tres etapas: discovery y research para entender el producto, diseño de la estrategia de testing,',
      textFull: {
        type: 'badge',
        item: { title: 'Mi Metodología', icon: 'method', href: '/methodology.html' }
      }
    },
    '#resueltos': {
      title: 'Logros',
      color: '#facc15',
      text:
        'Resultados que se miden con datos: regresiones que bajaron de horas a minutos, bugs críticos cazados antes de llegar al usuario y cobertura estable que sostiene el ritmo de entregas.',
      textFull: {
        type: 'badges',
        items: [
          {
            title: 'Balance de pruebas',
            icon: 'scales',
            points: [
              'Seleccioné escenarios para automatizar mediante una fórmula de ROI que considera variables como costos y severidad, permitiendo priorizar los casos de mayor criticidad lo que permitió pasar de un 70% manual y 30% automatizado a uno de 80% automatizado y 20% manual.'
            ],
            impact: [
              'Optimicé el aprovechamiento de los recursos de automatización, evitando invertir tiempo en escenarios de bajo valor y enfocando los esfuerzos en los casos con mayor relevancia para la calidad del producto y la reducción de riesgos.'
            ]
          },
          {
            title: 'Optimización de código',
            icon: 'code',
            points: [
              'Optimicé el código de automatización de UI mediante la implementación de buenas prácticas, clases y métodos reutilizables, parametrización de casos de prueba y ampliación de la cobertura.'
            ],
            impact: [
              'Mejoré la mantenibilidad y escalabilidad del framework, reduje la duplicación de código y facilité la incorporación de nuevos escenarios, haciendo que las pruebas fueran más consistentes y sencillas de mantener.'
            ]
          },
          {
            title: 'Trazabilidad de casos',
            icon: 'trace',
            points: [
              'Incorporé tags en los casos de prueba para identificar el equipo responsable, el ID del caso y su inclusión en la suite de regresión.'
            ],
            impact: [
              'Facilité la identificación, organización y ejecución selectiva de los casos de prueba, mejorando la trazabilidad y el mantenimiento de las suites.'
            ]
          },
          {
            title: 'Mapeo de Jira',
            icon: 'jira',
            points: [
              'Diseñé y desarrollé una aplicación que permite mapear los artefactos de un proyecto, visualizar sus relaciones mediante filtros y vistas personalizadas, e identificar tickets huérfanos o vinculaciones incorrectas.',
              'También incorpora dashboards de métricas orientados a QAs, Project Managers y Product Owners.'
            ],
            impact: [
              'Facilité la detección de problemas de trazabilidad y mejoré la visibilidad sobre el estado y las relaciones entre los distintos artefactos del proyecto.',
              'Además, centralicé información relevante para los diferentes roles, facilitando las tareas de seguimiento, auditoría y toma de decisiones.'
            ]
          },
          {
            title: 'Validación de workflows',
            icon: 'workflow',
            points: [
              'Desarrollé una aplicación de checklists para las distintas fases del ciclo de QA: Shift-left Testing, Sprint Testing, Test Documentation, Automation y Regression Testing.',
              'Incluye descripciones e infografías para facilitar la validación del trabajo que hacen los agentes de IA.'
            ],
            impact: [
              'Reduje la dependencia de las instrucciones contenidas en las skills y de la memoria del usuario para verificar el cumplimiento del proceso.',
              'Facilité la detección de pasos omitidos o incompletos.',
              'Mejoré la consistencia entre ejecuciones y permití auditar el trabajo de los agentes de manera más sencilla y accesible.'
            ]
          },
          {
            title: 'Configuración del Arnés de IA',
            icon: 'harness',
            points: [
              'Creé una herramienta para analizar y gestionar los componentes de distintos arneses de IA.'
            ],
            impact: [
              'Centralicé la administración y el análisis de los componentes del arnés, simplificando su configuración y mantenimiento.',
              'La gestión dinámica de MCPs permitió evitar la carga innecesaria de herramientas que no se utilizaban en una sesión, reduciendo el consumo potencial de tokens.',
              'La visualización de dependencias y el sistema de alertas facilitaron la identificación de errores y conflictos.',
              'Mientras que la posibilidad de cambiar modelos y administrar componentes brindó mayor flexibilidad y control sobre el comportamiento de los agentes.'
            ]
          },
          {
            title: 'Mejora del flujo de Jira',
            icon: 'cycle',
            points: [
              'Diseñé una entidad de ejecución de regresión (RTR) a nivel de producto en el modelo de Jira, porque el esquema solo representaba la regresión por sprint (STR) o por historia (ATR).',
              'La vinculé al plan de regresión (RTP) y al épico de artefactos de QA, con alcance de producto completo y ejecución por release, por hito o continua.'
            ],
            impact: [
              'La regresión dejó de perderse entre sprints: ahora tiene un resultado propio y trazable que reúne los casos de todos los sprints.',
              'El equipo puede reportar cobertura y veredictos GO/NO-GO sobre el producto completo, no solo sobre un sprint aislado.'
            ]
          },
          {
            title: 'Bugs reportados en el harness de QA',
            icon: 'risk',
            points: [
              'Detecté y documenté tres fallas de portabilidad en Windows del harness de QA: la migración cross-harness rechazaba junctions válidas, la verificación de variables marcaba falsos positivos y el comando de políticas de git rompía por una ruta /tmp inexistente (issues #25, #26 y #34).',
              'Cada reporte incluyó entorno, causa raíz, pasos de reproducción y un parche validado: normalizar separadores a POSIX y usar el directorio temporal del sistema.'
            ],
            impact: [
              'Los tres bugs quedaron cerrados y desbloquearon el flujo completo del harness en Windows: migración, commits y políticas de git.',
              'La causa raíz era compartida —rutas POSIX comparadas contra rutas nativas— así que el reporte dejó el patrón documentado para evitar una cuarta ocurrencia.'
            ]
          },
          {
            title: 'Sistema de subagentes de QA',
            icon: 'orchestration',
            points: [
              'Definí cinco roles especializados (qa-plan, qa-code, qa-write, qa-bulk y qa-vision) y los mapeé a seis skills de testing con más de 24 puntos de despacho en todo el pipeline: shift-left, sprint testing, documentación, automatización y regresión.',
              'Asigné cada tipo de tarea al modelo adecuado —razonamiento, código, mecánico, prosa y visión— y definí patrones de ejecución single, secuencial, paralelo, background e inline, con topes de concurrencia y fallback para horas pico.'
            ],
            impact: [
              'El pipeline pasó de pasos manuales sueltos a un flujo orquestado y repetible, donde cada tarea va al rol y al modelo más eficiente.',
              'El paralelismo en creación de casos, verificación y clasificación de fallos redujo el tiempo de las etapas más pesadas, y los modelos gratuitos bajaron el costo de las tareas mecánicas.'
            ]
          }
        ]
      }
    },
    '#herramientas': {
      title: 'Habilidades',
      color: '#facc15',
      text:
        'El stack que uso a diario: Playwright y Selenium para automatización, Postman y consola para APIs, Git con CI para integrar cambios, y Jira para seguir el trabajo de cerca.',
      textFull: {
        type: 'skills',
        groups: [
          {
            tab: 'IA agéntica',
            items: [
              { title: 'Context Engineering', icon: 'context', text: 'Diseño qué información le llega a cada agente en cada tarea: instrucciones claras, contexto recortado a lo relevante y ejemplos que alinean el resultado. Un contexto bien curado reduce errores, tokens desperdiciados y respuestas fuera de foco.' },
              { title: 'Harness Engineering', icon: 'harness', text: 'Construyo el andamiaje que opera a los agentes: agente principal, subagentes especializados, skills por etapa y herramientas conectadas por MCP. El arnés convierte pedidos sueltos en un flujo de trabajo repetible, observable y corregible.' },
              { title: 'Orquestación de agentes de IA', icon: 'orchestration', text: 'Coordino el trabajo entre un agente principal de QA y subagentes especialistas por fase —research, diseño, automatización, review— repartiendo tareas, revisando entregables y manteniendo el criterio humano en las decisiones clave.' }
            ]
          },
          {
            tab: 'QA funcional',
            items: [
              { title: 'Integración', icon: 'integration', text: 'Pruebo cómo se comunican los módulos entre sí: contratos de API, pasaje de datos y dependencias entre servicios. Detectar el desacople acá evita que el error aparezca recién en el flujo completo.' },
              { title: 'E2E', icon: 'e2e', text: 'Verifico los flujos completos de usuario de punta a punta, tal como los vive la persona usuaria: desde la entrada hasta la confirmación final, incluyendo los caminos de error más importantes.' },
              { title: 'Gestión y reportes', icon: 'report', text: 'Traduzco el estado de testing en información accionable: avance de casos, defectos por severidad, cobertura y riesgos abiertos, en reportes claros para que el equipo decida sin adivinar.' },
              { title: 'CI', icon: 'cycle', text: 'Integro las suites a pipelines de CI para que cada cambio se valide automáticamente al instante: regresión rápida en cada push y suite completa antes del release, sin depender de corridas manuales.' }
            ]
          },
          {
            tab: 'Técnicas y Estrategias',
            items: [
              { title: 'Estrategias de ejecución', icon: 'strategy', text: 'Defino cómo se ejecuta el testing antes de escribir un caso: orden por riesgo, entornos, datos de prueba, paralelización y criterios de salida, para que la corrida sea eficiente y repetible.' },
              { title: 'Técnicas de diseño de pruebas', icon: 'design', text: 'Diseño casos con técnicas clásicas y sistemáticas —partición de equivalencias, valores límite, tablas de decisión y casos de uso— para cubrir el comportamiento con pocos casos bien elegidos.' }
            ]
          },
          {
            tab: 'Enfoques y Metodologías',
            items: [
              { title: 'Shift-Left / Right', icon: 'shift', text: 'Shift-left: la calidad empieza temprano, con refinamiento y diseño de pruebas antes de codear. Shift-right: la validación sigue en producción con monitoreo y pruebas sobre el sistema real. El testing no termina en el release.' },
              { title: 'BDD', icon: 'bdd', text: 'Trabajo con escenarios en lenguaje común entre negocio, desarrollo y QA (Given/When/Then): cada historia se discute con ejemplos concretos antes de escribir código, y esos escenarios quedan como pruebas ejecutables.' },
              { title: 'Risk Based', icon: 'risk', text: 'Priorizo por riesgo: cruzo impacto en el negocio con probabilidad de falla para concentrar el esfuerzo donde duele más. Lo crítico se prueba a fondo; lo menor, con la cobertura justa.' },
              { title: 'Scrum', icon: 'scrum', text: 'Trabajo en sprints con refinamiento, planning, dailies, review y retrospectiva: el testing se integra al ritmo del equipo, con estimación y visibilidad del avance en cada iteración.' }
            ]
          }
        ]
      }
    },
    '#proyectos': {
      title: 'Proyectos',
      color: '#facc15',
      text:
        'Trabajos personales y experimentos donde pruebo ideas de punta a punta: automatización de flujos completos, integraciones con APIs y pequeñas aplicaciones.',
      textFull: {
        type: 'links',
        items: [
          { title: 'Jira Trace Mapper', icon: 'jira', href: '/proyectos.html#jira-trace-mapper' },
          { title: 'QA Flow Checker', icon: 'workflow', href: '/proyectos.html#qa-flow-checker' },
          { title: 'Harness Tweaker', icon: 'tweaker', href: '/proyectos.html#harness-tweaker' },
          { title: 'Agents Manager', icon: 'harness', href: '/proyectos.html#agents-manager' }
        ]
      }
    }
  },
  en: {
    '#contacto': {
      title: 'Contact',
      color: '#facc15',
      text: 'Pick the channel that works best for you.'
    },
    '#experiencia': {
      title: 'Experience',
      color: '#facc15',
      text:
        'Five years in QA, from manual testing to agentic automation. At a consulting firm for a health insurer I tested a patient platform: treatment authorizations',
      textFull: {
        type: 'experience',
        jobs: [
          {
            tab: 'Endava',
            meta: 'QA Engineer · 4 years',
            items: [
              {
                title: 'Patient platform',
                icon: 'patients',
                text: 'Tested an integral platform for patient and administrative-process management at a health insurer.'
              },
              {
                title: 'Authorizations',
                icon: 'shield',
                text: 'Worked mainly on the priority treatment and medication authorization module, and on user assistance for discount eligibility assessment.'
              },
              {
                title: 'Claims & billing',
                icon: 'invoice',
                text: 'Also tested functionalities related to insurance verification, claims, billing and financial reports.'
              }
            ]
          },
          {
            tab: 'Upex',
            meta: 'Agentic QA Engineer · 1 year',
            items: [
              {
                title: 'AI Test Management System',
                icon: 'aiChip',
                text: 'Built an AI-based Test Management System from scratch, with features and workflows aimed at agentic testing.'
              },
              {
                title: 'QA cycle',
                icon: 'cycle',
                text: 'Worked across every stage of the QA cycle, from user-story refinement and planning through automation, regression and release.'
              },
              {
                title: 'OpenCode harness',
                icon: 'harness',
                text: 'Used a custom OpenCode harness made of a main QA agent plus specialized subagents for different tasks of the process, with specific skills for each stage of the workflow.'
              }
            ]
          }
        ]
      }
    },
    '#metodologia': {
      title: 'Methodology',
      color: '#facc15',
      text:
        'My QA process with AI agents runs in three stages: discovery and research to understand the product, test-strategy design.',
      textFull: {
        type: 'badge',
        item: { title: 'My Methodology', icon: 'method', href: '/methodology.html' }
      }
    },
    '#resueltos': {
      title: 'Achievements',
      color: '#facc15',
      text:
        'Results measured with data: regressions cut from hours to minutes, critical bugs caught before they reach users, and stable coverage that keeps deliveries moving.',
      textFull: {
        type: 'badges',
        items: [
          {
            title: 'Test balance',
            icon: 'scales',
            points: [
              'I selected scenarios to automate using an ROI formula that weighs variables such as cost and severity, prioritizing the most critical cases — which took the suite from 70% manual / 30% automated to 80% automated / 20% manual.'
            ],
            impact: [
              'I optimized the use of automation resources, avoiding time spent on low-value scenarios and focusing effort on the cases that matter most for product quality and risk reduction.'
            ]
          },
          {
            title: 'Code optimization',
            icon: 'code',
            points: [
              'I optimized the UI automation code with good practices, reusable classes and methods, parameterized test cases, and broader coverage.'
            ],
            impact: [
              "I improved the framework's maintainability and scalability, reduced code duplication and made new scenarios easier to add, so the tests became more consistent and simpler to maintain."
            ]
          },
          {
            title: 'Case traceability',
            icon: 'trace',
            points: [
              'I added tags to test cases to identify the owning team, the case ID and whether it belongs to the regression suite.'
            ],
            impact: [
              'I made cases easier to identify, organize and run selectively, improving traceability and suite maintenance.'
            ]
          },
          {
            title: 'Jira mapping',
            icon: 'jira',
            points: [
              "I designed and built an application to map a project's artifacts, visualize their relationships through filters and custom views, and spot orphan tickets or incorrect links.",
              'It also includes metric dashboards aimed at QAs, Project Managers and Product Owners.'
            ],
            impact: [
              "I made traceability problems easier to spot and improved visibility into the state of and relationships between the project's artifacts.",
              'I also centralized relevant information for each role, easing follow-up, auditing and decision-making.'
            ]
          },
          {
            title: 'Workflow validation',
            icon: 'workflow',
            points: [
              'I built a checklist application for the stages of the QA cycle: Shift-left Testing, Sprint Testing, Test Documentation, Automation and Regression Testing.',
              'It includes descriptions and infographics that make it easier to validate the work AI agents do.'
            ],
            impact: [
              'I reduced the dependence on skill instructions and user memory to verify process compliance.',
              'I made missing or incomplete steps easier to detect.',
              'I improved consistency across runs and made agent work easier and more accessible to audit.'
            ]
          },
          {
            title: 'AI harness setup',
            icon: 'harness',
            points: [
              'I created a tool to analyze and manage the components of different AI harnesses.'
            ],
            impact: [
              'I centralized the administration and analysis of harness components, simplifying configuration and maintenance.',
              'Dynamic MCP management avoided loading tools that a session did not use, reducing potential token consumption.',
              'Dependency visualization and the alert system made errors and conflicts easier to identify.',
              'And the ability to switch models and manage components gave more flexibility and control over agent behavior.'
            ]
          },
          {
            title: 'Jira workflow improvement',
            icon: 'cycle',
            points: [
              'I designed a product-level regression execution entity (RTR) in the Jira model, because the schema only represented regression per sprint (STR) or per story (ATR).',
              'I linked it to the regression plan (RTP) and the QA Test Artifacts epic, with full-product scope and execution per release, per milestone or continuous.'
            ],
            impact: [
              'Regression stopped getting lost between sprints: it now has its own traceable result that aggregates the cases from every sprint.',
              'The team can report coverage and GO/NO-GO verdicts for the whole product, not just for an isolated sprint.'
            ]
          },
          {
            title: 'QA harness bug reports',
            icon: 'risk',
            points: [
              'I found and documented three Windows portability failures in the QA harness: cross-harness migration rejected valid junctions, the variable check raised false positives and the git policy command crashed on a missing /tmp path (issues #25, #26 and #34).',
              'Each report included environment, root cause, reproduction steps and a validated patch: normalize separators to POSIX and use the system temp directory.'
            ],
            impact: [
              'All three bugs were closed and unblocked the full harness flow on Windows: migration, commits and git policies.',
              'The root cause was shared —POSIX paths compared against native paths— so the reports left the pattern documented to prevent a fourth occurrence.'
            ]
          },
          {
            title: 'QA subagent system',
            icon: 'orchestration',
            points: [
              'I defined five specialized roles (qa-plan, qa-code, qa-write, qa-bulk and qa-vision) and mapped them to six testing skills across 24+ dispatch points in the pipeline: shift-left, sprint testing, documentation, automation and regression.',
              'I assigned each task type to the right model —reasoning, code, mechanical, prose and vision— and defined single, sequential, parallel, background and inline execution patterns, with concurrency caps and peak-hour fallback.'
            ],
            impact: [
              'The pipeline went from loose manual steps to an orchestrated, repeatable flow where every task goes to the most efficient role and model.',
              'Parallelism in case creation, verification and failure classification cut time on the heaviest stages, and free models lowered the cost of mechanical work.'
            ]
          }
        ]
      }
    },
    '#herramientas': {
      title: 'Skills',
      color: '#facc15',
      text:
        'The stack I use daily: Playwright and Selenium for automation, Postman and the console for APIs, Git with CI to integrate changes, and Jira to track work closely.',
      textFull: {
        type: 'skills',
        groups: [
          {
            tab: 'Agentic AI',
            items: [
              { title: 'Context Engineering', icon: 'context', text: 'I design what information reaches each agent on each task: clear instructions, context trimmed to what matters and examples that align the output. Well-curated context cuts errors, wasted tokens and off-target answers.' },
              { title: 'Harness Engineering', icon: 'harness', text: 'I build the scaffolding that operates the agents: a main agent, specialized subagents, skills per stage and tools connected over MCP. The harness turns loose requests into a repeatable, observable and correctable workflow.' },
              { title: 'AI agent orchestration', icon: 'orchestration', text: 'I coordinate the work between a main QA agent and phase specialists —research, design, automation, review— assigning tasks, checking deliverables and keeping human judgment on the key decisions.' }
            ]
          },
          {
            tab: 'Functional QA',
            items: [
              { title: 'Integration', icon: 'integration', text: 'I test how modules communicate with each other: API contracts, data passing and service dependencies. Catching a mismatch here keeps the error from surfacing only in the full flow.' },
              { title: 'E2E', icon: 'e2e', text: 'I verify complete user journeys end to end, exactly as the user lives them: from entry to final confirmation, including the most important error paths.' },
              { title: 'Management & reporting', icon: 'report', text: 'I turn testing status into actionable information: case progress, defects by severity, coverage and open risks, in clear reports so the team can decide without guessing.' },
              { title: 'CI', icon: 'cycle', text: 'I wire the suites into CI pipelines so every change is validated automatically on the spot: fast regression on each push and the full suite before release, with no manual runs.' }
            ]
          },
          {
            tab: 'Techniques & Strategies',
            items: [
              { title: 'Execution strategies', icon: 'strategy', text: 'I define how testing runs before writing a single case: risk-based ordering, environments, test data, parallelization and exit criteria, so the run is efficient and repeatable.' },
              { title: 'Test design techniques', icon: 'design', text: 'I design cases with classic, systematic techniques —equivalence partitioning, boundary values, decision tables and use cases— to cover behavior with a few well-chosen cases.' }
            ]
          },
          {
            tab: 'Approaches & Methodologies',
            items: [
              { title: 'Shift-Left / Right', icon: 'shift', text: 'Shift-left: quality starts early, with refinement and test design before coding. Shift-right: validation continues in production with monitoring and testing on the real system. Testing does not end at release.' },
              { title: 'BDD', icon: 'bdd', text: 'I work with scenarios in a shared language between business, development and QA (Given/When/Then): every story is discussed with concrete examples before code is written, and those scenarios stay as executable tests.' },
              { title: 'Risk Based', icon: 'risk', text: 'I prioritize by risk: business impact crossed with failure probability, to concentrate effort where it hurts most. Critical areas get deep testing; minor ones, just enough coverage.' },
              { title: 'Scrum', icon: 'scrum', text: 'I work in sprints with refinement, planning, dailies, review and retrospective: testing integrates with the team rhythm, with estimation and visible progress every iteration.' }
            ]
          }
        ]
      }
    },
    '#proyectos': {
      title: 'Projects',
      color: '#facc15',
      text:
        'Personal work and experiments where I test ideas end to end: full-flow automation, API integrations, and small applications.',
      textFull: {
        type: 'links',
        items: [
          { title: 'Jira Trace Mapper', icon: 'jira', href: '/proyectos.html#jira-trace-mapper' },
          { title: 'QA Flow Checker', icon: 'workflow', href: '/proyectos.html#qa-flow-checker' },
          { title: 'Harness Tweaker', icon: 'tweaker', href: '/proyectos.html#harness-tweaker' },
          { title: 'Agents Manager', icon: 'harness', href: '/proyectos.html#agents-manager' }
        ]
      }
    }
  }
};

const CONTACT_LINKEDIN = 'https://www.linkedin.com/in/pinto-lucas-nahuel/';

// HUD line-art drawings for the flip-card fronts: [tag, attrs] pairs built
// with createElementNS (the panel's no-innerHTML rule). One per Experience
// card, language-independent — the label travels with the copy instead.
const CARD_ICONS = {
  patients: [
    ['rect', { x: '4', y: '8', width: '40', height: '26', rx: '3' }],
    ['path', { d: 'M10 21h6l3-6 4 12 3-6h7' }],
    ['path', { d: 'M24 34v6' }],
    ['path', { d: 'M16 40h16' }]
  ],
  shield: [
    ['path', { d: 'M24 6l14 5v11c0 9.5-5.7 15.7-14 20-8.3-4.3-14-10.5-14-20V11l14-5z' }],
    ['path', { d: 'M17.5 24.5l4.5 4.5 8.5-9.5' }]
  ],
  invoice: [
    ['path', { d: 'M12 6h24v36l-6-4-6 4-6-4-6 4V6z' }],
    ['path', { d: 'M24 15v14' }],
    [
      'path',
      {
        d: 'M27.5 18.5c0-1.7-1.6-2.8-3.5-2.8s-3.5 1.1-3.5 2.8 1.6 2.5 3.5 2.8 3.5 1.1 3.5 2.8-1.6 2.8-3.5 2.8-3.5-1.1-3.5-2.8'
      }
    ]
  ],
  aiChip: [
    ['rect', { x: '14', y: '14', width: '20', height: '20', rx: '3' }],
    ['circle', { cx: '21', cy: '21', r: '1.8' }],
    ['circle', { cx: '27', cy: '27', r: '1.8' }],
    ['path', { d: 'M21 21l6 6' }],
    ['path', { d: 'M20 14V7' }],
    ['path', { d: 'M28 14V7' }],
    ['path', { d: 'M20 34v7' }],
    ['path', { d: 'M28 34v7' }],
    ['path', { d: 'M14 20H7' }],
    ['path', { d: 'M14 28H7' }],
    ['path', { d: 'M34 20h7' }],
    ['path', { d: 'M34 28h7' }]
  ],
  cycle: [
    ['path', { d: 'M24 8A16 16 0 1 0 40 24' }],
    ['path', { d: 'M36 28l4-4 4 4' }],
    ['path', { d: 'M17.5 24.5l4.5 4.5 9-10' }]
  ],
  harness: [
    ['circle', { cx: '24', cy: '24', r: '7' }],
    ['circle', { cx: '24', cy: '24', r: '2' }],
    ['circle', { cx: '8', cy: '8', r: '3.5' }],
    ['circle', { cx: '40', cy: '8', r: '3.5' }],
    ['circle', { cx: '8', cy: '40', r: '3.5' }],
    ['circle', { cx: '40', cy: '40', r: '3.5' }],
    ['path', { d: 'M11 11l6 6' }],
    ['path', { d: 'M37 11l-6 6' }],
    ['path', { d: 'M11 37l6-6' }],
    ['path', { d: 'M37 37l-6-6' }]
  ],
  // Achievements: one emblem per badge, same 48px HUD grid as the rest.
  scales: [
    ['path', { d: 'M24 8v32' }],
    ['path', { d: 'M16 40h16' }],
    ['path', { d: 'M9 14h30' }],
    ['path', { d: 'M9 14l-5 10h10z' }],
    ['path', { d: 'M4 24a5 5 0 0 1 10 0' }],
    ['path', { d: 'M39 14l-5 10h10z' }],
    ['path', { d: 'M34 24a5 5 0 0 1 10 0' }],
    ['circle', { cx: '24', cy: '8', r: '2' }]
  ],
  code: [
    ['path', { d: 'M19 15l-9 9 9 9' }],
    ['path', { d: 'M29 15l9 9-9 9' }],
    ['path', { d: 'M27 10l-6 28' }]
  ],
  trace: [
    ['path', { d: 'M21 27a7 7 0 0 1 0-10l4-4a7 7 0 0 1 10 10l-2 2' }],
    ['path', { d: 'M27 21a7 7 0 0 1 0 10l-4 4a7 7 0 0 1-10-10l2-2' }]
  ],
  jira: [
    ['rect', { x: '6', y: '10', width: '20', height: '28', rx: '3' }],
    ['path', { d: 'M6 20h20' }],
    ['path', { d: 'M14 20v18' }],
    ['path', { d: 'M30 24h12' }],
    ['path', { d: 'M38 20l4 4-4 4' }]
  ],
  workflow: [
    ['rect', { x: '5', y: '7', width: '14', height: '12', rx: '2' }],
    ['rect', { x: '29', y: '7', width: '14', height: '12', rx: '2' }],
    ['rect', { x: '17', y: '29', width: '14', height: '12', rx: '2' }],
    ['path', { d: 'M12 19v4h12' }],
    ['path', { d: 'M36 19v4H24' }],
    ['path', { d: 'M24 23v6' }],
    ['path', { d: 'M22 35l2 2 4-4' }]
  ],
  method: [
    ['rect', { x: '18', y: '4', width: '12', height: '7', rx: '2' }],
    ['rect', { x: '11', y: '8', width: '26', height: '34', rx: '3' }],
    ['path', { d: 'M17 20l2.5 2.5L24 18' }],
    ['path', { d: 'M17 29l2.5 2.5L24 27' }],
    ['path', { d: 'M27 20h5M27 29h5M18 36h12' }]
  ],
  tweaker: [
    ['path', { d: 'M8 14h32M8 24h32M8 34h32' }],
    ['circle', { cx: '18', cy: '14', r: '3.5' }],
    ['circle', { cx: '31', cy: '24', r: '3.5' }],
    ['circle', { cx: '23', cy: '34', r: '3.5' }]
  ],
  // Skills (Habilidades): one emblem per card.
  context: [
    ['path', { d: 'M15 7H7v8M33 7h8v8M15 33v8H7M33 41h8v-8' }],
    ['circle', { cx: '24', cy: '24', r: '6' }],
    ['circle', { cx: '24', cy: '24', r: '1.8' }]
  ],
  orchestration: [
    ['rect', { x: '5', y: '18', width: '11', height: '12', rx: '2' }],
    ['rect', { x: '19', y: '18', width: '11', height: '12', rx: '2' }],
    ['rect', { x: '33', y: '18', width: '11', height: '12', rx: '2' }],
    ['path', { d: 'M16 24h3M30 24h3' }],
    ['path', { d: 'M17.5 22.5 19 24l-1.5 1.5M28.5 22.5 30 24l-1.5 1.5' }]
  ],
  integration: [
    ['rect', { x: '5', y: '14', width: '15', height: '20', rx: '2' }],
    ['rect', { x: '28', y: '14', width: '15', height: '20', rx: '2' }],
    ['path', { d: 'M20 24h8' }],
    ['path', { d: 'M10 21h5M33 27h5' }]
  ],
  e2e: [
    ['rect', { x: '6', y: '8', width: '36', height: '32', rx: '3' }],
    ['path', { d: 'M6 16h36' }],
    ['path', { d: 'M11 28h6l3-6 4 10 3-6h4' }],
    ['circle', { cx: '11', cy: '12', r: '1.4' }],
    ['circle', { cx: '17', cy: '12', r: '1.4' }]
  ],
  report: [
    ['path', { d: 'M10 6v34h30' }],
    ['path', { d: 'M16 34v-8M24 34V18M32 34V24' }],
    ['path', { d: 'M14 14l8-4 6 3 8-5' }]
  ],
  strategy: [
    ['circle', { cx: '24', cy: '24', r: '15' }],
    ['circle', { cx: '24', cy: '24', r: '8' }],
    ['circle', { cx: '24', cy: '24', r: '1.8' }]
  ],
  design: [
    ['path', { d: 'M21 6h6' }],
    ['path', { d: 'M22 6v12L12 36a3 3 0 0 0 3 4h18a3 3 0 0 0 3-4L26 18V6' }],
    ['path', { d: 'M17 30h14' }],
    ['circle', { cx: '21', cy: '34', r: '1.4' }],
    ['circle', { cx: '27', cy: '33', r: '1.1' }]
  ],
  shift: [
    ['path', { d: 'M38 17H14' }],
    ['path', { d: 'M19 11l-6 6 6 6' }],
    ['path', { d: 'M10 31h24' }],
    ['path', { d: 'M29 25l6 6-6 6' }]
  ],
  bdd: [
    ['rect', { x: '8', y: '9', width: '32', height: '21', rx: '5' }],
    ['path', { d: 'M17 30l-3 8 11-8' }],
    ['path', { d: 'M15 17h18M15 23h12' }]
  ],
  risk: [
    ['path', { d: 'M24 8L42 38H6z' }],
    ['path', { d: 'M24 20v8' }],
    ['circle', { cx: '24', cy: '33', r: '1.8' }]
  ],
  scrum: [
    ['rect', { x: '8', y: '8', width: '32', height: '32', rx: '3' }],
    ['path', { d: 'M18.6 8v32M29.3 8v32' }],
    ['rect', { x: '11.5', y: '13', width: '4', height: '6', rx: '1' }],
    ['rect', { x: '22', y: '13', width: '4', height: '6', rx: '1' }],
    ['rect', { x: '32.8', y: '13', width: '4', height: '6', rx: '1' }]
  ]
};

// Badge illustrations for the dialog: a small line drawing of the badge itself,
// shared by achievements (middle column) and experience (left column). Same
// declarative [tag, attrs] shape as CARD_ICONS, on a 200px canvas, painted by
// the .fig-* classes in panel.css (theme aware).
const BADGE_FIGURES = {
  scales: [
    ['circle', { cx: '100', cy: '106', r: '79', class: 'fig-halo' }],
    ['path', { d: 'M72 162h56', class: 'fig-line' }],
    ['path', { d: 'M100 56v106', class: 'fig-line' }],
    ['path', { d: 'M44 58h112', class: 'fig-line' }],
    ['circle', { cx: '100', cy: '58', r: '4.5', class: 'fig-dot' }],
    ['path', { d: 'M48 58v22', class: 'fig-soft' }],
    ['path', { d: 'M152 58v22', class: 'fig-soft' }],
    ['path', { d: 'M28 84q20 18 40 0', class: 'fig-line' }],
    ['path', { d: 'M132 84q20 18 40 0', class: 'fig-line' }],
    ['rect', { x: '36', y: '64', width: '6', height: '18', rx: '2', class: 'fig-fill' }],
    ['rect', { x: '47', y: '64', width: '6', height: '18', rx: '2', class: 'fig-fill' }],
    ['rect', { x: '58', y: '64', width: '6', height: '18', rx: '2', class: 'fig-fill' }],
    ['rect', { x: '69', y: '64', width: '6', height: '18', rx: '2', class: 'fig-fill' }],
    ['rect', { x: '149', y: '64', width: '6', height: '18', rx: '2', class: 'fig-fill' }]
  ],
  code: [
    ['rect', { x: '34', y: '36', width: '132', height: '128', rx: '12', class: 'fig-line' }],
    ['path', { d: 'M34 64h132', class: 'fig-soft' }],
    ['circle', { cx: '48', cy: '50', r: '3', class: 'fig-dot' }],
    ['circle', { cx: '60', cy: '50', r: '3', class: 'fig-soft' }],
    ['circle', { cx: '72', cy: '50', r: '3', class: 'fig-soft' }],
    ['path', { d: 'M76 82L60 104l16 22', class: 'fig-line' }],
    ['path', { d: 'M124 82l16 22-16 22', class: 'fig-line' }],
    ['path', { d: 'M106 78L94 130', class: 'fig-soft' }],
    ['rect', { x: '58', y: '138', width: '12', height: '12', rx: '3', class: 'fig-fill' }],
    ['rect', { x: '76', y: '138', width: '12', height: '12', rx: '3', class: 'fig-fill' }],
    ['rect', { x: '94', y: '138', width: '12', height: '12', rx: '3', class: 'fig-fill' }],
    ['path', { d: 'M112 144h10', class: 'fig-accent' }],
    ['path', { d: 'M118 139l5 5-5 5', class: 'fig-accent' }],
    ['rect', { x: '128', y: '136', width: '24', height: '16', rx: '4', class: 'fig-accent' }]
  ],
  trace: [
    ['rect', { x: '40', y: '44', width: '72', height: '112', rx: '9', class: 'fig-line' }],
    ['path', { d: 'M94 44v18h18', class: 'fig-soft' }],
    ['path', { d: 'M54 82h42', class: 'fig-soft' }],
    ['path', { d: 'M54 96h34', class: 'fig-soft' }],
    ['path', { d: 'M54 110h42', class: 'fig-soft' }],
    ['circle', { cx: '112', cy: '64', r: '3', class: 'fig-dot' }],
    ['circle', { cx: '112', cy: '100', r: '3', class: 'fig-dot' }],
    ['circle', { cx: '112', cy: '136', r: '3', class: 'fig-dot' }],
    ['path', { d: 'M116 64h20', class: 'fig-dash' }],
    ['path', { d: 'M116 100h20', class: 'fig-dash' }],
    ['path', { d: 'M116 136h20', class: 'fig-dash' }],
    ['circle', { cx: '150', cy: '64', r: '10', class: 'fig-soft' }],
    ['circle', { cx: '150', cy: '100', r: '10', class: 'fig-accent' }],
    ['circle', { cx: '150', cy: '136', r: '10', class: 'fig-soft' }],
    ['path', { d: 'M145 100l4 4 7-8', class: 'fig-accent' }]
  ],
  jira: [
    ['path', { d: 'M100 76l21 12v24l-21 12-21-12V88z', class: 'fig-line' }],
    ['path', { d: 'M100 90l10 10-10 10-10-10z', class: 'fig-fill' }],
    ['path', { d: 'M100 76V41', class: 'fig-soft' }],
    ['path', { d: 'M118 88l37-9', class: 'fig-soft' }],
    ['path', { d: 'M116 113l19 34', class: 'fig-soft' }],
    ['path', { d: 'M84 113l-19 34', class: 'fig-soft' }],
    ['path', { d: 'M82 88l-37-9', class: 'fig-dash' }],
    ['circle', { cx: '100', cy: '30', r: '11', class: 'fig-soft' }],
    ['circle', { cx: '166', cy: '74', r: '11', class: 'fig-soft' }],
    ['circle', { cx: '142', cy: '158', r: '11', class: 'fig-soft' }],
    ['circle', { cx: '58', cy: '158', r: '11', class: 'fig-soft' }],
    ['circle', { cx: '34', cy: '74', r: '11', class: 'fig-accent' }],
    ['path', { d: 'M34 68v7', class: 'fig-accent' }],
    ['circle', { cx: '34', cy: '80', r: '1.6', class: 'fig-accent-dot' }],
    ['circle', { cx: '100', cy: '30', r: '3', class: 'fig-dot' }],
    ['circle', { cx: '166', cy: '74', r: '3', class: 'fig-dot' }],
    ['circle', { cx: '142', cy: '158', r: '3', class: 'fig-dot' }],
    ['circle', { cx: '58', cy: '158', r: '3', class: 'fig-dot' }]
  ],
  workflow: [
    ['rect', { x: '40', y: '38', width: '120', height: '126', rx: '12', class: 'fig-line' }],
    ['path', { d: 'M82 38V28a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v10', class: 'fig-soft' }],
    ['rect', { x: '56', y: '62', width: '16', height: '16', rx: '4', class: 'fig-soft' }],
    ['path', { d: 'M60 70l3 3 6-7', class: 'fig-accent' }],
    ['path', { d: 'M82 70h56', class: 'fig-soft' }],
    ['rect', { x: '56', y: '88', width: '16', height: '16', rx: '4', class: 'fig-soft' }],
    ['path', { d: 'M60 96l3 3 6-7', class: 'fig-accent' }],
    ['path', { d: 'M82 96h44', class: 'fig-soft' }],
    ['rect', { x: '56', y: '114', width: '16', height: '16', rx: '4', class: 'fig-soft' }],
    ['path', { d: 'M60 122l3 3 6-7', class: 'fig-accent' }],
    ['path', { d: 'M82 122h56', class: 'fig-soft' }],
    ['rect', { x: '56', y: '140', width: '16', height: '16', rx: '4', class: 'fig-dash' }],
    ['path', { d: 'M82 148h36', class: 'fig-soft' }]
  ],
  harness: [
    ['circle', { cx: '100', cy: '100', r: '72', class: 'fig-halo' }],
    ['path', { d: 'M126 100h35', class: 'fig-soft' }],
    ['path', { d: 'M113 122l18 31', class: 'fig-soft' }],
    ['path', { d: 'M87 122l-18 31', class: 'fig-soft' }],
    ['path', { d: 'M74 100H39', class: 'fig-dash' }],
    ['path', { d: 'M87 78L69 47', class: 'fig-soft' }],
    ['path', { d: 'M113 78l18-31', class: 'fig-soft' }],
    ['rect', { x: '76', y: '76', width: '48', height: '48', rx: '11', class: 'fig-line' }],
    ['rect', { x: '90', y: '90', width: '20', height: '20', rx: '4', class: 'fig-fill' }],
    ['path', { d: 'M90 76V66M110 76V66', class: 'fig-soft' }],
    ['path', { d: 'M90 124v10M110 124v10', class: 'fig-soft' }],
    ['path', { d: 'M76 90H66M76 110H66', class: 'fig-soft' }],
    ['path', { d: 'M124 90h10M124 110h10', class: 'fig-soft' }],
    ['circle', { cx: '172', cy: '100', r: '10', class: 'fig-soft' }],
    ['circle', { cx: '136', cy: '162', r: '10', class: 'fig-soft' }],
    ['circle', { cx: '64', cy: '162', r: '10', class: 'fig-soft' }],
    ['circle', { cx: '28', cy: '100', r: '10', class: 'fig-accent' }],
    ['circle', { cx: '172', cy: '100', r: '3', class: 'fig-dot' }],
    ['circle', { cx: '136', cy: '162', r: '3', class: 'fig-dot' }],
    ['circle', { cx: '64', cy: '162', r: '3', class: 'fig-dot' }],
    ['circle', { cx: '64', cy: '38', r: '3', class: 'fig-dot' }],
    ['circle', { cx: '136', cy: '38', r: '3', class: 'fig-dot' }]
  ],
  // Experience badges: one drawing per job card.
  patients: [
    ['circle', { cx: '100', cy: '100', r: '78', class: 'fig-halo' }],
    ['rect', { x: '44', y: '30', width: '112', height: '140', rx: '14', class: 'fig-line' }],
    ['circle', { cx: '100', cy: '78', r: '15', class: 'fig-soft' }],
    ['path', { d: 'M76 116c0-14 11-24 24-24s24 10 24 24', class: 'fig-soft' }],
    ['path', { d: 'M58 140h18l7-12 8 24 7-14h26', class: 'fig-line' }],
    ['circle', { cx: '100', cy: '78', r: '3', class: 'fig-dot' }]
  ],
  shield: [
    ['circle', { cx: '100', cy: '100', r: '78', class: 'fig-halo' }],
    ['path', { d: 'M100 30l44 15v34c0 29-17 48-44 61-27-13-44-32-44-61V45z', class: 'fig-line' }],
    ['path', { d: 'M100 42l33 11v26c0 22-13 37-33 47-20-10-33-25-33-47V53z', class: 'fig-dash' }],
    ['path', { d: 'M82 96l13 14 25-28', class: 'fig-accent' }]
  ],
  invoice: [
    ['circle', { cx: '100', cy: '100', r: '78', class: 'fig-halo' }],
    ['path', { d: 'M64 28h72v144l-12-9-12 9-12-9-12 9-12-9-12 9z', class: 'fig-line' }],
    ['path', { d: 'M80 56h40', class: 'fig-soft' }],
    ['path', { d: 'M80 74h40', class: 'fig-soft' }],
    ['path', { d: 'M80 92h26', class: 'fig-soft' }],
    ['path', { d: 'M100 112v40', class: 'fig-accent' }],
    [
      'path',
      {
        d: 'M112 122c0-4-5-7-12-7s-12 3-12 7 5 6 12 7 12 3 12 7-5 7-12 7-12-3-12-7',
        class: 'fig-accent'
      }
    ]
  ],
  aiChip: [
    ['circle', { cx: '100', cy: '100', r: '78', class: 'fig-halo' }],
    ['rect', { x: '60', y: '60', width: '80', height: '80', rx: '14', class: 'fig-line' }],
    ['rect', { x: '82', y: '82', width: '36', height: '36', rx: '8', class: 'fig-fill' }],
    ['path', { d: 'M60 82H38M60 118H38M140 82h22M140 118h22', class: 'fig-soft' }],
    ['path', { d: 'M82 60V38M118 60V38M82 140v22M118 140v22', class: 'fig-soft' }],
    ['circle', { cx: '38', cy: '82', r: '4', class: 'fig-dot' }],
    ['circle', { cx: '162', cy: '118', r: '4', class: 'fig-accent-dot' }],
    ['circle', { cx: '82', cy: '38', r: '4', class: 'fig-dot' }],
    ['circle', { cx: '118', cy: '162', r: '4', class: 'fig-dot' }]
  ],
  cycle: [
    ['circle', { cx: '100', cy: '100', r: '78', class: 'fig-halo' }],
    ['path', { d: 'M100 34A66 66 0 1 1 43 67', class: 'fig-line' }],
    ['path', { d: 'M94 25l11 9-11 9', class: 'fig-line' }],
    ['circle', { cx: '100', cy: '100', r: '27', class: 'fig-soft' }],
    ['path', { d: 'M88 100l8 9 16-18', class: 'fig-accent' }]
  ],
  // Skills (Habilidades): one drawing per card, for the dialog.
  context: [
    ['circle', { cx: '100', cy: '100', r: '78', class: 'fig-halo' }],
    ['path', { d: 'M62 48H36v26M138 48h26v26M62 152H36v-26M138 152h26v-26', class: 'fig-line' }],
    ['circle', { cx: '100', cy: '100', r: '30', class: 'fig-line' }],
    ['circle', { cx: '100', cy: '100', r: '17', class: 'fig-soft' }],
    ['circle', { cx: '100', cy: '100', r: '5', class: 'fig-accent-dot' }]
  ],
  orchestration: [
    ['circle', { cx: '100', cy: '100', r: '78', class: 'fig-halo' }],
    ['rect', { x: '28', y: '74', width: '44', height: '52', rx: '9', class: 'fig-line' }],
    ['rect', { x: '78', y: '74', width: '44', height: '52', rx: '9', class: 'fig-line' }],
    ['rect', { x: '128', y: '74', width: '44', height: '52', rx: '9', class: 'fig-accent' }],
    ['path', { d: 'M50 88h20M50 100h20M50 112h13', class: 'fig-soft' }],
    ['path', { d: 'M100 88h20M100 100h20M100 112h13', class: 'fig-soft' }],
    ['path', { d: 'M150 88h12M150 100h12', class: 'fig-soft' }],
    ['path', { d: 'M68 100h10M118 100h10', class: 'fig-accent' }],
    ['path', { d: 'M74 94l4 6-4 6M124 94l4 6-4 6', class: 'fig-accent' }]
  ],
  integration: [
    ['circle', { cx: '100', cy: '100', r: '78', class: 'fig-halo' }],
    ['rect', { x: '36', y: '58', width: '56', height: '84', rx: '10', class: 'fig-line' }],
    ['rect', { x: '108', y: '58', width: '56', height: '84', rx: '10', class: 'fig-line' }],
    ['path', { d: 'M52 82h24M52 100h24M52 118h16', class: 'fig-soft' }],
    ['path', { d: 'M124 82h24M124 100h24M124 118h16', class: 'fig-soft' }],
    ['path', { d: 'M92 92h16M104 88l4 4-4 4', class: 'fig-accent' }],
    ['circle', { cx: '100', cy: '118', r: '6', class: 'fig-accent' }]
  ],
  e2e: [
    ['rect', { x: '32', y: '42', width: '136', height: '116', rx: '12', class: 'fig-line' }],
    ['path', { d: 'M32 70h136', class: 'fig-soft' }],
    ['circle', { cx: '48', cy: '56', r: '3.5', class: 'fig-dot' }],
    ['circle', { cx: '62', cy: '56', r: '3.5', class: 'fig-soft' }],
    ['circle', { cx: '76', cy: '56', r: '3.5', class: 'fig-soft' }],
    ['path', { d: 'M52 118h18l10-18 12 34 10-20h20', class: 'fig-line' }],
    ['circle', { cx: '52', cy: '118', r: '5', class: 'fig-dot' }],
    ['path', { d: 'M152 108l6 7 12-14', class: 'fig-accent' }]
  ],
  report: [
    ['circle', { cx: '100', cy: '100', r: '78', class: 'fig-halo' }],
    ['path', { d: 'M48 44v112h108', class: 'fig-line' }],
    ['rect', { x: '66', y: '112', width: '16', height: '44', rx: '3', class: 'fig-fill' }],
    ['rect', { x: '94', y: '92', width: '16', height: '64', rx: '3', class: 'fig-fill' }],
    ['rect', { x: '122', y: '72', width: '16', height: '84', rx: '3', class: 'fig-accent' }],
    ['path', { d: 'M62 66l22-10 18 8 24-14', class: 'fig-line' }],
    ['path', { d: 'M118 52h10v10', class: 'fig-accent' }]
  ],
  strategy: [
    ['circle', { cx: '96', cy: '104', r: '62', class: 'fig-line' }],
    ['circle', { cx: '96', cy: '104', r: '40', class: 'fig-soft' }],
    ['circle', { cx: '96', cy: '104', r: '19', class: 'fig-line' }],
    ['circle', { cx: '96', cy: '104', r: '5', class: 'fig-accent-dot' }],
    ['path', { d: 'M96 104L150 50', class: 'fig-accent' }],
    ['path', { d: 'M136 46l14 4-4 14', class: 'fig-accent' }],
    ['circle', { cx: '96', cy: '104', r: '76', class: 'fig-halo' }]
  ],
  design: [
    ['circle', { cx: '100', cy: '100', r: '78', class: 'fig-halo' }],
    ['path', { d: 'M84 34h32', class: 'fig-line' }],
    ['path', { d: 'M90 34v44L54 144a10 10 0 0 0 9 15h74a10 10 0 0 0 9-15L110 78V34', class: 'fig-line' }],
    ['path', { d: 'M68 118h64', class: 'fig-soft' }],
    ['circle', { cx: '88', cy: '136', r: '5', class: 'fig-accent-dot' }],
    ['circle', { cx: '108', cy: '130', r: '3.5', class: 'fig-accent-dot' }],
    ['circle', { cx: '98', cy: '146', r: '3', class: 'fig-dot' }]
  ],
  shift: [
    ['circle', { cx: '100', cy: '100', r: '78', class: 'fig-halo' }],
    ['path', { d: 'M160 76H56', class: 'fig-line' }],
    ['path', { d: 'M76 56L52 76l24 20', class: 'fig-line' }],
    ['path', { d: 'M40 124h104', class: 'fig-accent' }],
    ['path', { d: 'M124 104l24 20-24 20', class: 'fig-accent' }]
  ],
  bdd: [
    ['circle', { cx: '100', cy: '100', r: '78', class: 'fig-halo' }],
    ['rect', { x: '36', y: '52', width: '128', height: '84', rx: '22', class: 'fig-line' }],
    ['path', { d: 'M66 136l-10 28 36-28', class: 'fig-line' }],
    ['path', { d: 'M60 82h80M60 102h56', class: 'fig-soft' }],
    ['path', { d: 'M138 102l6 7 12-14', class: 'fig-accent' }]
  ],
  risk: [
    ['circle', { cx: '100', cy: '100', r: '78', class: 'fig-halo' }],
    ['path', { d: 'M100 48L156 146H44z', class: 'fig-line' }],
    ['path', { d: 'M100 90v28', class: 'fig-accent' }],
    ['circle', { cx: '100', cy: '132', r: '4.5', class: 'fig-accent-dot' }]
  ],
  scrum: [
    ['rect', { x: '36', y: '40', width: '128', height: '120', rx: '12', class: 'fig-line' }],
    ['path', { d: 'M79 40v120M121 40v120', class: 'fig-soft' }],
    ['rect', { x: '47', y: '56', width: '21', height: '26', rx: '4', class: 'fig-fill' }],
    ['rect', { x: '47', y: '92', width: '21', height: '26', rx: '4', class: 'fig-soft' }],
    ['rect', { x: '90', y: '56', width: '21', height: '26', rx: '4', class: 'fig-soft' }],
    ['rect', { x: '132', y: '56', width: '21', height: '26', rx: '4', class: 'fig-accent' }],
    ['path', { d: 'M137 66l3 3 6-6', class: 'fig-accent' }],
    ['path', { d: 'M48 52h110', class: 'fig-soft' }]
  ]
};

function buildBadgeFigure(name) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 200 200');
  svg.setAttribute('class', 'badge-figure-svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  (BADGE_FIGURES[name] || []).forEach(([tag, attrs]) => {
    const node = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    svg.appendChild(node);
  });
  return svg;
}

function buildCardIcon(name, strokeColor) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 48 48');
  svg.setAttribute('class', 'copy-card-icon');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  // The painted stroke comes from the .copy-card-icon rule (stroke:
  // currentColor), so the drawn line follows the element's color. Logros
  // badges pass yellow here; everything else keeps the theme cyan.
  if (strokeColor) svg.style.color = strokeColor;
  (CARD_ICONS[name] || []).forEach(([tag, attrs]) => {
    const node = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    svg.appendChild(node);
  });
  return svg;
}

// Extruded 3D copy of a badge icon (Experiencia first card): the same SVG
// stacked in depth so the stroke edges read as a solid object when the
// wrapper rotates in. Pure CSS 3D — no WebGL needed for one small emblem.
// Interior perspective box: recessed back wall plus four converging
// wall planes, shared by the first Experiencia card and Metodología.
function buildBadgeBox() {
  const box = document.createElement('div');
  box.className = 'badge-box';
  box.setAttribute('aria-hidden', 'true');
  const back = document.createElement('div');
  back.className = 'badge-box-back';
  const wallLeft = document.createElement('div');
  wallLeft.className = 'badge-box-wall badge-box-wall--left';
  const wallRight = document.createElement('div');
  wallRight.className = 'badge-box-wall badge-box-wall--right';
  box.append(back, wallLeft, wallRight);
  return box;
}

function buildBadge3D(name, color, titleText) {
  const portal = document.createElement('div');
  portal.className = 'badge-3d-portal';
  portal.setAttribute('aria-hidden', 'true');
  const enter = document.createElement('div');
  enter.className = 'badge-3d-enter';
  const float = document.createElement('div');
  float.className = 'badge-3d-float';
  const object = document.createElement('div');
  object.className = 'badge-3d-object';
  for (let i = 0; i < 8; i++) {
    const layer = document.createElement('span');
    layer.className = 'badge-3d-layer';
    layer.style.transform = 'translateZ(' + (i - 3.5) * 1.5 + 'px)';
    layer.appendChild(buildCardIcon(name, color));
    object.appendChild(layer);
  }
  float.appendChild(object);
  enter.appendChild(float);
  const title = document.createElement('div');
  title.className = 'badge-3d-portal-title';
  title.textContent = titleText;
  portal.append(enter, title);
  return portal;
}

export function createOptionPanel() {
  const panel = document.getElementById('option-panel');
  const body = document.getElementById('option-panel-body');
  const title = document.getElementById('option-panel-title');
  const text = document.getElementById('option-panel-text');
  const actions = document.getElementById('option-panel-actions');
  const mailLink = document.getElementById('option-panel-mail');
  const linkedinLink = document.getElementById('option-panel-linkedin');
  const closeButton = document.getElementById('option-panel-close');
  const expandButton = document.getElementById('option-panel-expand');
  const expandLabel = document.getElementById('option-panel-expand-label');

  let isOpen = false;
  let isExpanded = false;
  let returnFocus = null;
  let swapTimer = null;
  let expandTimer = null;
  let currentKey = null;

  // Camera-pan layout: on expand the wheel tucks into the left column
  // (under the HUD — the wedge stays above it, both in y and in z) and the
  // panel's left edge stops before the wheel's visible bounds (GAP_PANEL) —
  // the two never touch. Measured from the wheel's REST position (applied
  // pan subtracted) so re-measuring while already panned (resize) stays
  // correct, and from the WIDEST label at full scale so stepping the wheel
  // while expanded cannot walk a longer chip off the left edge or under the
  // panel.
  function measurePan() {
    const hud = document.querySelector('.corner-hud');
    const wrap = document.querySelector('.wheel-wrap');
    if (!hud || !wrap) return;

    const rootStyle = document.documentElement.style;
    const applied = parseFloat(rootStyle.getPropertyValue('--wheel-pan')) || 0;

    // Every item is centred on the same axis, but only the selected one is
    // drawn at full size (--sc). Dividing each rect by its own slot scale
    // recovers the chip's real width, so the union below is "the widest
    // label the wheel can select", not just the ones parked at slot 0 now.
    const parts = wrap.querySelectorAll('.wheel-hint, .wheel-item');
    let widest = 0;
    parts.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width) return;
      const scale =
        parseFloat(getComputedStyle(el).getPropertyValue('--sc')) || 1;
      widest = Math.max(widest, rect.width / scale);
    });
    if (!widest) return;

    const wrapRect = wrap.getBoundingClientRect();
    const restCenter = wrapRect.left + wrapRect.width / 2 - applied;
    const restLeft = restCenter - widest / 2;
    const restWidth = widest;

    const WHEEL_LEFT = 24;
    const GAP_PANEL = 40;
    const hudRect = hud.getBoundingClientRect();
    const wheelLeft = hudRect.left + WHEEL_LEFT;
    const panelLeft = wheelLeft + restWidth + GAP_PANEL;

    rootStyle.setProperty('--wheel-pan', wheelLeft - restLeft + 'px');
    rootStyle.setProperty('--panel-expanded-w', window.innerWidth - panelLeft + 'px');
  }

  function setExpandLabel() {
    const key = isExpanded ? 'readLess' : 'readMore';
    expandLabel.setAttribute('data-i18n', key);
    expandLabel.textContent = t(key);
  }

  // Copy can be a plain string (teasers, most entries), the badges model
  // (Logros: one medallion per achievement) or the experience model
  // (Experiencia: one medallion per job card, tabbed by employer). Named
  // content lives in the badge dialog; the badge itself stays a compact
  // emblem. Everything is built with DOM APIs — never HTML parsing — so the
  // panel keeps its no-innerHTML rule.
  const BADGE_ICON_COLOR = '#ffcc00';
  const badgeItems = new WeakMap();

  function renderCopy(content) {
    // A rebuilt grid invalidates the dialog's item data: close it rather than
    // leave a stale badge on screen after a language or section change.
    closeBadgeModal();
    // The metodologia portal lives on <body>; drop stale copies on rebuild.
    document
      .querySelectorAll('.badge-3d-portal--single')
      .forEach((el) => el.remove());
    const type = content && content.type;
    const isBadges = type === 'badges';
    const isExperience = type === 'experience';
    const isSingleBadge = type === 'badge';
    const isLinks = type === 'links';
    const isSkills = type === 'skills';
    text.classList.toggle(
      'is-badges',
      isBadges || isExperience || isSingleBadge || isLinks || isSkills
    );
    text.classList.toggle('is-experience', isExperience);
    text.classList.remove('is-structured');
    if (typeof content === 'string') {
      text.textContent = content;
      text.scrollTop = 0;
      return;
    }
    const root = isSingleBadge
      ? buildSingleBadge(content.item)
      : isLinks
        ? buildLinkGrid(content.items)
        : isSkills
          ? buildSkills(content.groups)
          : isExperience
            ? buildExperience(content.jobs)
            : buildBadgeGrid(content.items);
    text.scrollTop = 0;
    text.replaceChildren(root);
  }

  // Experience: the same medallion grid as the achievements, split by
  // employer. The tabs pick the company, the line under them names the role
  // and period, and the grid below holds that job's badges.
  let experienceJobs = [];
  let experienceTabs = [];
  let experienceMeta = null;
  let experienceGrid = null;
  let experienceJobIndex = 0;

  function buildExperience(jobs) {
    experienceJobs = jobs;
    experienceJobIndex = Math.min(experienceJobIndex, jobs.length - 1);

    const wrap = document.createElement('div');
    wrap.className = 'exp-panel';

    const tablist = document.createElement('div');
    tablist.className = 'exp-tabs';
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-label', t('experienceTabs'));

    experienceTabs = jobs.map((job, index) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'exp-tab';
      tab.id = 'exp-tab-' + index;
      tab.setAttribute('role', 'tab');
      tab.textContent = job.tab;
      tab.addEventListener('click', () => selectExperienceJob(index, false));
      tab.addEventListener('keydown', (event) => {
        const last = experienceTabs.length - 1;
        let next = null;
        if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
        else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = last;
        if (next === null) return;
        event.preventDefault();
        selectExperienceJob(next, true);
      });
      tablist.appendChild(tab);
      return tab;
    });

    const meta = document.createElement('p');
    meta.className = 'exp-meta';

    const grid = document.createElement('ul');
    grid.className = 'copy-badge-grid exp-grid';
    grid.id = 'exp-panel';
    grid.setAttribute('role', 'tabpanel');
    grid.setAttribute('tabindex', '0');

    wrap.append(tablist, meta, grid);
    experienceMeta = meta;
    experienceGrid = grid;
    paintExperienceJob(experienceJobIndex);
    return wrap;
  }

  function selectExperienceJob(index, moveFocus) {
    if (index === experienceJobIndex) {
      if (moveFocus && experienceTabs[index]) experienceTabs[index].focus();
      return;
    }
    paintExperienceJob(index);
    if (moveFocus && experienceTabs[index]) experienceTabs[index].focus();
  }

  function paintExperienceJob(index) {
    const job = experienceJobs[index];
    if (!job) return;
    experienceJobIndex = index;
    experienceTabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('aria-controls', 'exp-panel');
      tab.tabIndex = active ? 0 : -1;
    });
    experienceMeta.textContent = job.meta;
    experienceGrid.setAttribute('aria-labelledby', 'exp-tab-' + index);
    text.querySelectorAll('.badge-3d-portal').forEach((el) => el.remove());
    experienceGrid.replaceChildren(
      ...job.items.map((item, i) => buildBadgeCard(item, i, job.items, job))
    );
    // A badge from the previous job is gone with its grid.
    closeBadgeModal();
  }

  // Skills (Habilidades): the experience tabbed layout, grouped by area and
  // with no meta line. Items carry a title, an icon and a short text; the
  // dialog shows drawing + text like Experiencia.
  let skillsGroups = [];
  let skillsTabs = [];
  let skillsGrid = null;
  let skillsIndex = 0;
  let skillsPrev = null;
  let skillsNext = null;
  let skillsStep = 0;

  function buildSkills(groups) {
    skillsGroups = groups;
    skillsIndex = Math.min(skillsIndex, groups.length - 1);

    const wrap = document.createElement('div');
    wrap.className = 'exp-panel';

    const tablist = document.createElement('div');
    tablist.className = 'exp-tabs';
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-label', t('tools'));

    skillsTabs = groups.map((group, index) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'exp-tab';
      tab.id = 'skills-tab-' + index;
      tab.setAttribute('role', 'tab');
      tab.textContent = group.tab;
      tab.addEventListener('click', () => selectSkillsGroup(index, false));
      tab.addEventListener('keydown', (event) => {
        const last = skillsTabs.length - 1;
        let next = null;
        if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
        else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = last;
        if (next === null) return;
        event.preventDefault();
        selectSkillsGroup(next, true);
      });
      tablist.appendChild(tab);
      return tab;
    });

    // Groups with more than 3 cards get the sliding-window pager (side
    // arrows shift the row one card at a time, always 3 on screen); groups
    // of 3 or fewer hide the arrows and show everything.
    const prev = buildBadgeArrow('prev');
    const next = buildBadgeArrow('next');
    prev.classList.add('badge-pager-arrow');
    next.classList.add('badge-pager-arrow');
    prev.setAttribute('data-i18n-aria', 'prevCard');
    prev.setAttribute('aria-label', t('prevCard'));
    next.setAttribute('data-i18n-aria', 'nextCard');
    next.setAttribute('aria-label', t('nextCard'));
    skillsPrev = prev;
    skillsNext = next;
    prev.addEventListener('click', () => {
      skillsStep = Math.max(0, skillsStep - 1);
      applySkillsPager();
    });
    next.addEventListener('click', () => {
      skillsStep += 1;
      applySkillsPager();
    });

    const stage = document.createElement('div');
    stage.className = 'badge-pager-stage';

    const grid = document.createElement('ul');
    grid.className = 'copy-badge-grid exp-grid';
    grid.id = 'skills-panel';
    grid.setAttribute('role', 'tabpanel');
    grid.setAttribute('tabindex', '0');
    stage.appendChild(grid);

    const pager = document.createElement('div');
    pager.className = 'badge-pager skills-pager';
    pager.append(prev, stage, next);

    wrap.append(tablist, pager);
    skillsGrid = grid;
    paintSkillsGroup(skillsIndex);
    return wrap;
  }

  function applySkillsPager() {
    if (!skillsGrid) return;
    const count = skillsGrid.children.length;
    const hasPager = count > 3;
    const maxStep = Math.max(0, count - 3);
    skillsStep = Math.min(maxStep, Math.max(0, skillsStep));
    if (skillsPrev) skillsPrev.hidden = !hasPager;
    if (skillsNext) skillsNext.hidden = !hasPager;
    if (skillsPrev) {
      skillsPrev.setAttribute('aria-disabled', String(skillsStep === 0));
    }
    if (skillsNext) {
      skillsNext.setAttribute(
        'aria-disabled',
        String(skillsStep === maxStep)
      );
    }
    // One card + gap per step, as a share of the track width.
    skillsGrid.style.transform = hasPager
      ? `translateX(calc(${(-100 * skillsStep) / count}% - ${skillsStep / count} * var(--badge-gap-x)))`
      : '';
    [...skillsGrid.children].forEach((card, index) => {
      const inWindow =
        !hasPager || (index >= skillsStep && index < skillsStep + 3);
      card.tabIndex = inWindow ? 0 : -1;
      if (inWindow) card.removeAttribute('aria-hidden');
      else card.setAttribute('aria-hidden', 'true');
    });
  }

  function selectSkillsGroup(index, moveFocus) {
    if (index === skillsIndex) {
      if (moveFocus && skillsTabs[index]) skillsTabs[index].focus();
      return;
    }
    paintSkillsGroup(index);
    if (moveFocus && skillsTabs[index]) skillsTabs[index].focus();
  }

  function paintSkillsGroup(index) {
    const group = skillsGroups[index];
    if (!group) return;
    skillsIndex = index;
    skillsTabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('aria-controls', 'skills-panel');
      tab.tabIndex = active ? 0 : -1;
    });
    skillsGrid.setAttribute('aria-labelledby', 'skills-tab-' + index);
    const job = { tab: group.tab, skills: true };
    // Rebuilding the cards must not animate the track from the previous
    // group's offset: snap first, then restore the transition.
    skillsGrid.style.transition = 'none';
    skillsStep = 0;
    skillsGrid.classList.toggle('skills-track', group.items.length > 3);
    skillsGrid.style.setProperty('--pager-cols', String(group.items.length));
    skillsGrid.replaceChildren(
      ...group.items.map((item, i) => buildBadgeCard(item, i, group.items, job))
    );
    applySkillsPager();
    void skillsGrid.offsetWidth;
    skillsGrid.style.transition = '';
    closeBadgeModal();
  }

  // Link badges (Proyectos): every card on screen at once in a single row
  // of four, each one a link to its section on proyectos.html (the slug
  // after # selects the slide there).
  function buildLinkGrid(items) {
    const grid = document.createElement('div');
    grid.className = 'copy-badge-grid badge-grid-4';
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', t('projects'));
    items.forEach((item, index) =>
      grid.appendChild(buildBadgeCard(item, index, items))
    );
    return grid;
  }

  // Single badge (Metodología): one Logros-style plaque centred in the pane.
  // It is a real link, so click/Enter navigate to the methodology page
  // instead of opening the dialog.
  function buildSingleBadge(item) {
    const wrap = document.createElement('div');
    wrap.className = 'badge-single';

    const card = document.createElement('a');
    card.className = 'copy-card copy-card--badge badge-single-card';
    card.href = item.href;
    card.setAttribute('aria-label', item.title);

    const scene = document.createElement('div');
    scene.className = 'copy-card-scene';

    const front = document.createElement('div');
    front.className =
      'copy-card-face copy-card-front copy-badge-front copy-badge-front--mcdoor';

    const buildMedalCopy = () => {
      const medal = document.createElement('span');
      medal.className = 'copy-badge-medal';
      medal.appendChild(buildCardIcon(item.icon, BADGE_ICON_COLOR));
      return medal;
    };

    // Interior perspective box behind the leaves (same cavity as the
    // first Experiencia card); the 3D object emerges from it below.
    front.append(buildBadgeBox());

    // Horizontal double door: the top leaf slides right and the bottom
    // leaf slides left, each carrying its half of the medal.
    const doorTop = document.createElement('div');
    doorTop.className = 'badge-door-h badge-door-h--top';
    doorTop.setAttribute('aria-hidden', 'true');
    doorTop.appendChild(buildMedalCopy());
    const doorBottom = document.createElement('div');
    doorBottom.className = 'badge-door-h badge-door-h--bottom';
    doorBottom.setAttribute('aria-hidden', 'true');
    doorBottom.appendChild(buildMedalCopy());

    front.append(doorTop, doorBottom);
    scene.appendChild(front);
    card.appendChild(scene);

    // Portal with the spinning 3D icon + title below it, positioned over
    // this card on hover/focus (same pattern as the Experiencia first card).
    // It lives on <body> as a fixed layer so the object can overflow the
    // card (and even the pane) without being clipped by either.
    const portal = buildBadge3D(item.icon, BADGE_ICON_COLOR, item.title);
    portal.classList.add('badge-3d-portal--single');
    document.body.appendChild(portal);
    const placePortal = () => {
      const cardRect = card.getBoundingClientRect();
      portal.style.left = cardRect.left + 'px';
      portal.style.top = cardRect.top + 'px';
      portal.style.width = cardRect.width + 'px';
      portal.style.height = cardRect.height + 'px';
    };
    const openPortal = () => {
      if (!card.matches(':hover') && !card.matches(':focus-visible')) return;
      placePortal();
      portal.classList.add('is-open');
    };
    const closePortal = () => portal.classList.remove('is-open');
    card.addEventListener('mouseenter', openPortal);
    card.addEventListener('mouseleave', () => {
      if (!card.matches(':focus-visible')) closePortal();
    });
    card.addEventListener('focus', openPortal);
    card.addEventListener('blur', () => {
      if (!card.matches(':hover')) closePortal();
    });
    window.addEventListener('resize', () => {
      if (portal.classList.contains('is-open')) placePortal();
    });
    text.addEventListener('scroll', () => {
      if (portal.classList.contains('is-open')) placePortal();
    });

    wrap.appendChild(card);
    return wrap;
  }

  // Achievements: three badges on screen at a time inside a sliding track —
  // the side arrows translate the whole row, so paging feels like one
  // continuous strip instead of swapping pages. Each badge is a button
  // that opens the badge dialog.
  function buildBadgeGrid(items) {
    const pager = document.createElement('div');
    pager.className = 'badge-pager';

    const stage = document.createElement('div');
    stage.className = 'badge-pager-stage';

    const grid = document.createElement('ul');
    grid.className = 'copy-badge-grid badge-pager-track';
    grid.setAttribute('aria-label', t('achievements'));
    items.forEach((item, index) =>
      grid.appendChild(buildBadgeCard(item, index, items))
    );

    const prev = buildBadgeArrow('prev');
    const next = buildBadgeArrow('next');
    prev.classList.add('badge-pager-arrow');
    next.classList.add('badge-pager-arrow');

    const perPage = 3;
    const pages = Math.ceil(items.length / perPage);
    let page = 0;

    function paint() {
      grid.dataset.page = String(page);
      grid.style.setProperty('--pager-cols', String(items.length));
      grid.style.setProperty('--pager-pages', String(pages));
      grid.style.setProperty('--pager-page', String(page));
      [...grid.children].forEach((card, index) => {
        const inPage = Math.floor(index / perPage) === page;
        card.tabIndex = inPage ? 0 : -1;
        if (inPage) card.removeAttribute('aria-hidden');
        else card.setAttribute('aria-hidden', 'true');
      });
      prev.setAttribute('aria-disabled', String(page === 0));
      next.setAttribute('aria-disabled', String(page === pages - 1));
    }

    prev.addEventListener('click', () => {
      page = Math.max(0, page - 1);
      paint();
    });
    next.addEventListener('click', () => {
      page = Math.min(pages - 1, page + 1);
      paint();
    });

    stage.appendChild(grid);
    pager.append(prev, stage, next);
    paint();
    return pager;
  }

  // Badge: a round HUD emblem. Clicking it opens the dialog — the badge
  // itself stays a compact emblem, so the grid never has to grow for the
  // longest piece of copy. `job` is set only for experience badges; it tells
  // the dialog to show one text column instead of the achievement's
  // action/impact pair.
  //
  // Every badge hides its title at rest. Logros and Habilidades badges open
  // like a horizontal double sliding door (two leaves part sideways);
  // Proyectos and Experiencia use the vertical door (leaves part
  // up/down). Both uncover the title fixed in the centre.
  function buildBadgeCard(item, index, items, job) {
    // A badge with an href (Proyectos) is a real link to that page's
    // section; the rest are buttons that open the dialog.
    const isLink = Boolean(item.href);
    const isExpFirst =
      Boolean(job) && !job.skills && job.tab === 'Endava' && index === 0;
    const card = document.createElement(isLink ? 'a' : 'li');
    card.className =
      'copy-card copy-card--badge' +
      (isLink ? ' copy-card--linkbadge' : '') +
      (isExpFirst ? ' copy-card--expfirst' : '');
    if (isLink) {
      card.href = item.href;
    } else {
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-haspopup', 'dialog');
      badgeItems.set(card, { items, index, job });
    }
    card.setAttribute('aria-label', item.title);

    const scene = document.createElement('div');
    scene.className = 'copy-card-scene';

    const front = document.createElement('div');
    front.className = 'copy-card-face copy-card-front copy-badge-front';

    const buildMedal = () => {
      const medal = document.createElement('span');
      medal.className = 'copy-badge-medal';
      medal.appendChild(buildCardIcon(item.icon, BADGE_ICON_COLOR));
      return medal;
    };

    const reveal = document.createElement('div');
    reveal.className = 'badge-reveal';
    reveal.setAttribute('aria-hidden', 'true');
    const revealTitleLayer = document.createElement('div');
    revealTitleLayer.className = 'badge-reveal-title';
    revealTitleLayer.setAttribute('aria-hidden', 'true');
    const revealTitle = document.createElement('span');
    revealTitle.className = 'copy-badge-title';
    revealTitle.textContent = item.title;
    revealTitleLayer.appendChild(revealTitle);

    if (isLink) {
      // Proyectos: diagonal double door — the top-left triangle slides up
      // and the bottom-right triangle slides down along their shared
      // diagonal seam, uncovering the fixed title centre-out.
      front.classList.add('copy-badge-front--diag');
      revealTitleLayer.classList.add('badge-reveal-title--diag');
      const doorTl = document.createElement('div');
      doorTl.className = 'badge-door-d badge-door-d--tl';
      doorTl.setAttribute('aria-hidden', 'true');
      doorTl.appendChild(buildMedal());
      const doorBr = document.createElement('div');
      doorBr.className = 'badge-door-d badge-door-d--br';
      doorBr.setAttribute('aria-hidden', 'true');
      doorBr.appendChild(buildMedal());
      front.append(reveal, revealTitleLayer, doorTl, doorBr);
    } else if (job && !job.skills) {
      // Experiencia: vertical double door — top and bottom
      // leaves part upward/downward, uncovering the fixed title.
      front.classList.add('copy-badge-front--door-v');
      revealTitleLayer.classList.add('badge-reveal-title--door-v');
      const doorTop = document.createElement('div');
      doorTop.className = 'badge-door-v badge-door--top';
      doorTop.setAttribute('aria-hidden', 'true');
      doorTop.appendChild(buildMedal());
      const doorBottom = document.createElement('div');
      doorBottom.className = 'badge-door-v badge-door--bottom';
      doorBottom.setAttribute('aria-hidden', 'true');
      doorBottom.appendChild(buildMedal());
      if (isExpFirst) {
        // Interior box behind the doors: recessed back wall + converging
        // top/bottom walls so the opening reads as a deep cavity the 3D
        // object emerges from (its portal layer floats above all this).
        front.append(buildBadgeBox());
      }
      front.append(reveal, revealTitleLayer, doorTop, doorBottom);
    } else if (!job || job.skills) {
      // Logros and Habilidades: double sliding door. Two leaves meet at the centre seam,
      // each carrying its half of the medal (centred on the seam), and part
      // sideways on hover/focus to uncover the fixed title.
      front.classList.add('copy-badge-front--door');
      revealTitleLayer.classList.add('badge-reveal-title--door');
      const doorLeft = document.createElement('div');
      doorLeft.className = 'badge-door badge-door--left';
      doorLeft.setAttribute('aria-hidden', 'true');
      doorLeft.appendChild(buildMedal());
      const doorRight = document.createElement('div');
      doorRight.className = 'badge-door badge-door--right';
      doorRight.setAttribute('aria-hidden', 'true');
      doorRight.appendChild(buildMedal());
      front.append(reveal, revealTitleLayer, doorLeft, doorRight);
    } else {
      // Slide layer (the medal) sweeps up and out on hover/focus. Under it,
      // the dark reveal panel slides up from below while the title stays
      // fixed in the centre, uncovered bottom-to-top by the rising panel.
      const slide = document.createElement('div');
      slide.className = 'badge-slide';
      slide.appendChild(buildMedal());
      front.append(slide, reveal, revealTitleLayer);
    }

    scene.appendChild(front);
    card.appendChild(scene);
    // The 3D object + title live outside the card (portal on the pane), so
    // they can pop beyond its bounds — the grid would clip them otherwise.
    // Positioned over this card on hover/focus, removed when the grid is
    // rebuilt (paintExperienceJob / renderCopy).
    if (isExpFirst) {
      const portal = buildBadge3D(item.icon, BADGE_ICON_COLOR, item.title);
      // Deferred: renderCopy replaces the pane's children right after the
      // build, which would wipe a portal appended during it.
      queueMicrotask(() => text.appendChild(portal));
      const placePortal = () => {
        const cardRect = card.getBoundingClientRect();
        const paneRect = text.getBoundingClientRect();
        portal.style.left =
          cardRect.left - paneRect.left + text.scrollLeft + 'px';
        portal.style.top =
          cardRect.top - paneRect.top + text.scrollTop + 'px';
        portal.style.width = cardRect.width + 'px';
        portal.style.height = cardRect.height + 'px';
      };
      const openPortal = () => {
        // Only open while the card itself is hovered or keyboard-focused.
        // The focus return after closing the dialog must not reopen it
        // while its doors stay shut.
        if (!card.matches(':hover') && !card.matches(':focus-visible')) return;
        placePortal();
        portal.classList.add('is-open');
      };
      const closePortal = () => portal.classList.remove('is-open');
      card.addEventListener('mouseenter', openPortal);
      card.addEventListener('mouseleave', () => {
        // Moving the mouse away must not hide the portal while the card
        // is still keyboard-focused (its doors stay open then too).
        if (!card.matches(':focus-visible')) closePortal();
      });
      card.addEventListener('focus', openPortal);
      card.addEventListener('blur', () => {
        if (!card.matches(':hover')) closePortal();
      });
      window.addEventListener('resize', () => {
        if (portal.classList.contains('is-open')) placePortal();
      });
    }
    return card;
  }

  // The badge dialog: one instance for the whole panel, filled from the
  // clicked badge. A native <dialog> gives the top layer, the backdrop,
  // Escape and the focus return to the badge for free. The side arrows walk
  // the same list without closing the dialog.
  let badgeModal = null;
  let badgeModalState = null;
  let badgeModalCard = null;
  let badgeModalTitle = null;
  let badgeModalKicker = null;
  let badgeModalMedal = null;
  let badgeModalGrid = null;
  let badgeModalPrev = null;
  let badgeModalNext = null;

  function buildBadgeArrow(direction) {
    const NS = 'http://www.w3.org/2000/svg';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'badge-modal-arrow badge-modal-arrow--' + direction;
    button.setAttribute(
      'data-i18n-aria',
      direction === 'prev' ? 'badgesPrev' : 'badgesNext'
    );
    button.setAttribute(
      'aria-label',
      t(direction === 'prev' ? 'badgesPrev' : 'badgesNext')
    );
    button.setAttribute('aria-disabled', 'false');
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS(NS, 'path');
    path.setAttribute(
      'd',
      direction === 'prev' ? 'M15 4 7 12 15 20' : 'M9 4 17 12 9 20'
    );
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '2');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    button.appendChild(svg);
    return button;
  }

  function buildBadgeModal() {
    if (badgeModal) return badgeModal;
    const dialog = document.createElement('dialog');
    dialog.className = 'badge-modal';
    dialog.setAttribute('aria-labelledby', 'badge-modal-title');

    const card = document.createElement('div');
    card.className = 'badge-modal-card';

    const head = document.createElement('header');
    head.className = 'badge-modal-head';

    const medal = document.createElement('span');
    medal.className = 'badge-modal-medal';

    const titles = document.createElement('div');
    titles.className = 'badge-modal-titles';
    const kicker = document.createElement('span');
    kicker.className = 'badge-modal-kicker';
    kicker.setAttribute('aria-hidden', 'true');
    const title = document.createElement('h2');
    title.className = 'badge-modal-title';
    title.id = 'badge-modal-title';
    // Announced when the arrows walk the list: focus stays on the arrow, so
    // the title has to speak for the change.
    title.setAttribute('aria-live', 'polite');
    titles.append(kicker, title);

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'badge-modal-close';
    close.setAttribute('data-i18n-aria', 'badgeClose');
    close.setAttribute('aria-label', t('badgeClose'));
    const closeSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    closeSvg.setAttribute('viewBox', '0 0 16 16');
    closeSvg.setAttribute('width', '15');
    closeSvg.setAttribute('height', '15');
    closeSvg.setAttribute('aria-hidden', 'true');
    const closePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    closePath.setAttribute('d', 'M2 2 14 14M14 2 2 14');
    closePath.setAttribute('stroke', 'currentColor');
    closePath.setAttribute('stroke-width', '2');
    closePath.setAttribute('stroke-linecap', 'round');
    closeSvg.appendChild(closePath);
    close.appendChild(closeSvg);

    head.append(medal, titles, close);

    const grid = document.createElement('div');
    grid.className = 'badge-modal-grid';

    card.append(head, grid);

    const shell = document.createElement('div');
    shell.className = 'badge-modal-shell';
    const prev = buildBadgeArrow('prev');
    const next = buildBadgeArrow('next');
    shell.append(prev, card, next);
    dialog.appendChild(shell);
    document.body.appendChild(dialog);

    close.addEventListener('click', () => dialog.close());
    prev.addEventListener('click', () => stepBadgeModal(-1));
    next.addEventListener('click', () => stepBadgeModal(1));
    // Arrow keys walk the badges while the dialog owns the focus.
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        stepBadgeModal(event.key === 'ArrowRight' ? 1 : -1);
      }
    });
    // Backdrop clicks land on the dialog box itself; the shell stops them.
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    badgeModal = dialog;
    badgeModalCard = card;
    badgeModalTitle = title;
    badgeModalKicker = kicker;
    badgeModalMedal = medal;
    badgeModalGrid = grid;
    badgeModalPrev = prev;
    badgeModalNext = next;
    return dialog;
  }

  function openBadgeModal(entry) {
    if (!entry) return;
    // The portal belongs to the hover underneath; park it while the
    // dialog is up (it must not outlive the modal).
    text.querySelectorAll('.badge-3d-portal.is-open').forEach((el) =>
      el.classList.remove('is-open')
    );
    const dialog = buildBadgeModal();
    renderBadgeModal(entry);
    if (!dialog.open) dialog.showModal();
    // Clicking the badge collects it (completion may schedule the
    // congratulation once this dialog closes).
    collectCard(badgeCardId(entry));
  }

  // Catalog ids in js/lib/badges.js derive from the same fields: logros by
  // icon, experiencia by tab + icon, habilidades by icon.
  function badgeCardId(entry) {
    const item = entry.items[entry.index];
    if (entry.job && entry.job.skills) return 'skill-' + item.icon;
    if (entry.job) {
      return 'exp-' + entry.job.tab.toLowerCase() + '-' + item.icon;
    }
    return 'logro-' + item.icon;
  }

  function collectLinkCard(card) {
    if (card.classList.contains('badge-single-card')) {
      collectCard('metodologia-card');
    } else if (card.classList.contains('copy-card--linkbadge')) {
      const slug = (card.getAttribute('href') || '').split('#')[1];
      if (slug) collectCard('proyecto-' + slug);
    }
  }

  function stepBadgeModal(direction) {
    if (!badgeModalState) return;
    const { items, index, job } = badgeModalState;
    const next = Math.min(items.length - 1, Math.max(0, index + direction));
    if (next === index) return;
    renderBadgeModal({ items, index: next, job });
  }

  function renderBadgeModal(entry) {
    const { items, index, job } = entry;
    const item = items[index];
    badgeModalState = entry;
    const isSkills = Boolean(job && job.skills);
    const isExperience = Boolean(job) && !isSkills;
    badgeModalCard.classList.toggle('is-experience', isExperience);
    badgeModalCard.classList.toggle('is-skills', isSkills);
    if (isSkills) {
      badgeModalKicker.textContent = job.tab;
    } else if (isExperience) {
      badgeModalKicker.textContent = job.tab + ' · ' + job.meta;
    } else {
      badgeModalKicker.textContent =
        t('badgeCounter') + ' ' + (index + 1) + ' / ' + items.length;
    }
    badgeModalTitle.textContent = item.title;
    badgeModalMedal.replaceChildren(buildCardIcon(item.icon, BADGE_ICON_COLOR));
    if (isSkills || isExperience) {
      badgeModalGrid.replaceChildren(
        buildModalFigure(item.icon),
        buildModalColumn('text', '', [item.text])
      );
    } else {
      badgeModalGrid.replaceChildren(
        buildModalColumn(
          'action',
          t('badgeAction'),
          item.points || (item.text ? [item.text] : [])
        ),
        buildModalFigure(item.icon),
        buildModalColumn('impact', t('badgeImpact'), item.impact || [])
      );
    }
    // aria-disabled, not `disabled`: a disabled button drops focus, and the
    // arrow keys only reach the dialog while focus is inside it.
    badgeModalPrev.setAttribute('aria-disabled', String(index === 0));
    badgeModalNext.setAttribute(
      'aria-disabled',
      String(index === items.length - 1)
    );
    // Long copy scrolls inside the card: a new badge starts at its top.
    badgeModalCard.scrollTop = 0;
  }

  function closeBadgeModal() {
    if (badgeModal && badgeModal.open) badgeModal.close();
  }

  function buildModalColumn(kind, heading, entries) {
    const section = document.createElement('section');
    section.className = 'badge-modal-col badge-modal-col--' + kind;
    if (heading) {
      const title = document.createElement('h3');
      title.textContent = heading;
      section.appendChild(title);
    }
    const list = document.createElement('ul');
    entries.forEach((entry) => {
      const li = document.createElement('li');
      li.textContent = entry;
      list.appendChild(li);
    });
    section.appendChild(list);
    return section;
  }

  function buildModalFigure(name) {
    const figure = document.createElement('figure');
    figure.className = 'badge-modal-figure';
    figure.appendChild(buildBadgeFigure(name));
    return figure;
  }

  // Click opens the badge dialog, but a text selection must not: the drag
  // that selects fires selectstart, and the flag is re-armed on the next
  // pointerdown so it never leaks into a later plain click.
  let selectingInCard = false;
  text.addEventListener('pointerdown', () => {
    selectingInCard = false;
  });
  text.addEventListener('selectstart', (event) => {
    if (event.target.closest && event.target.closest('.copy-card')) {
      selectingInCard = true;
    }
  });
  text.addEventListener('click', (event) => {
    const card = event.target.closest && event.target.closest('.copy-card--badge');
    const wasSelecting = selectingInCard;
    selectingInCard = false;
    if (!card || wasSelecting) return;
    // A badge that is a real link (Proyectos, Metodología) collects on the
    // click, then navigates on its own.
    if (card.tagName === 'A') {
      collectLinkCard(card);
      return;
    }
    openBadgeModal(badgeItems.get(card));
  });
  text.addEventListener('keydown', (event) => {
    const card = event.target.closest && event.target.closest('.copy-card--badge');
    if (!card) return;
    // Links keep their native Enter activation (see click handler above),
    // but the Enter click still collects the card first.
    if (card.tagName === 'A') {
      if (event.key === 'Enter') collectLinkCard(card);
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openBadgeModal(badgeItems.get(card));
    }
  });

  // The visible copy always matches the level: full text while expanded,
  // teaser while narrow (entries without a full copy always show their one
  // text). delay defers the swap so the words land with the new panel width
  // instead of racing ahead of it.
  function syncText(delay) {
    const strings = PANEL_COPY[getLang()] || PANEL_COPY.es;
    const copy = currentKey && strings[currentKey];
    if (!copy) return;
    if (expandTimer) window.clearTimeout(expandTimer);
    const write = () => {
      renderCopy(isExpanded && copy.textFull ? copy.textFull : copy.text);
    };
    if (delay) expandTimer = window.setTimeout(write, delay);
    else write();
  }

  function setExpanded(next, textDelay) {
    // Mobile: the panel already spans the width — no expansion, no pan.
    if (next && window.innerWidth <= 767) return;
    if (next === isExpanded) return;
    isExpanded = next;
    if (next) {
      measurePan();
    } else {
      document.documentElement.style.removeProperty('--wheel-pan');
      document.documentElement.style.removeProperty('--panel-expanded-w');
    }
    panel.classList.toggle('is-expanded', next);
    expandButton.setAttribute('aria-expanded', String(next));
    setExpandLabel();
    syncText(textDelay || 0);
    // The face veil (CSS: html:has(#option-panel.is-expanded) #face-veil)
    // follows the class — it fades 0 -> 100 over the person, in place.
  }

  function fill(key) {
    const strings = PANEL_COPY[getLang()] || PANEL_COPY.es;
    const copy = strings[key];
    if (!copy) return false;
    currentKey = key;
    markSection('panel:' + key.slice(1));
    title.textContent = copy.title;
    title.style.color = copy.color;

    const isContact = key === '#contacto';
    actions.style.display = isContact ? 'flex' : 'none';
    text.style.display = isContact ? 'none' : 'block';

    // Two-level copy: every text entry now carries teaser + full version,
    // so the toggle exists for all of them. The expansion itself is
    // independent of the toggle (contact opens wide with its links only).
    expandButton.hidden = !copy.textFull;
    setExpandLabel();
    syncText(0);
    return true;
  }

  function open(key, opener, options) {
    if (opener !== undefined) returnFocus = opener;

    if (isOpen) {
      // Another option while open: quick content fade, no re-slide. The
      // expansion level is kept — a collapsed panel swaps in collapsed, an
      // expanded one swaps in expanded (fill renders the right level).
      body.style.opacity = '0';
      if (swapTimer) window.clearTimeout(swapTimer);
      swapTimer = window.setTimeout(() => {
        fill(key);
        body.style.opacity = '1';
      }, 120);
      return;
    }

    if (!fill(key)) return;
    isOpen = true;
    panel.removeAttribute('inert');
    panel.setAttribute('aria-hidden', 'false');
    // Opens at rest (collapsed): expanding is the user's choice via the
    // toggle, and once chosen it sticks across wheel selections. A deep
    // link can ask for more: options.expanded arrives with the full copy
    // already deployed (setExpanded no-ops on mobile, no expansion there);
    // options.instant drops the text delay too — with the transitions
    // killed there is no width animation left for the words to land with.
    panel.classList.add('is-open');
    if (options && options.expanded) setExpanded(true, options.instant ? 0 : 240);
  }

  function close() {
    if (!isOpen) return;
    closeBadgeModal();
    isOpen = false;
    setExpanded(false);
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    panel.setAttribute('inert', '');
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
  }

  closeButton.addEventListener('click', close);

  // Expand toggle: the full text waits for the panel to be mostly wide
  // (delay on expand), the teaser swaps back immediately on collapse.
  expandButton.addEventListener('click', () => {
    const strings = PANEL_COPY[getLang()] || PANEL_COPY.es;
    const copy = currentKey && strings[currentKey];
    if (!copy || !copy.textFull) return;
    const next = !isExpanded;
    setExpanded(next, next ? 240 : 0);
  });

  // Keep the geometry honest while expanded: re-measure on resize and drop
  // the pan when the viewport becomes mobile (the panel already spans the
  // width). Growing back into desktop does NOT force the expansion — the
  // level only changes through the toggle or a fresh open.
  window.addEventListener('resize', () => {
    if (!isOpen) return;
    if (window.innerWidth <= 767) {
      if (isExpanded) setExpanded(false);
    } else if (isExpanded) {
      measurePan();
    }
  });

  // Contact actions: assembled mailto (anti-scraping) or LinkedIn profile.
  mailLink.addEventListener('click', (event) => {
    event.preventDefault();
    window.location.href = 'mailto:' + contactMailto();
  });
  linkedinLink.addEventListener('click', (event) => {
    event.preventDefault();
    window.open(CONTACT_LINKEDIN, '_blank', 'noopener,noreferrer');
  });

  // Click outside closes it; the wheel and its hints manage it themselves,
  // and the HUD is a control surface, not the page: switching theme or
  // language must not tear down the panel the reader is using.
  document.addEventListener('click', (event) => {
    if (!isOpen) return;
    if (panel.contains(event.target)) return;
    if (
      event.target.closest &&
      event.target.closest(
        '.wheel-item, .wheel-hint, #wheel, .corner-hud, .badge-modal, .badges-modal, .badges-button'
      )
    ) {
      return;
    }
    close();
  });

  document.addEventListener('keydown', (event) => {
    // Escape belongs to whichever dialog is open (badge, checklist,
    // congratulations): the panel stays behind it and must survive.
    if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    close();
  });

  // ES/EN flip while open: re-render the visible copy in the new language.
  window.addEventListener('langchange', () => {
    if (isOpen && currentKey) fill(currentKey);
  });

  return {
    open,
    close,
    isOpen: () => isOpen
  };
}
