/**
 * Methodology wall copy: one entry per panel on the tube, in rotation order.
 *
 * The first panel is the entry wall (it explains the interaction), the next
 * three are the stages of the process and the last one closes the loop. Each
 * stage names the artifact it hands to the next, so the copy matches the
 * methodology text on about.html without repeating it word for word.
 */

export const METHOD_PANELS = [
  {
    id: 'intro',
    cover: true,
    es: {
      kicker: 'El centro del gráfico',
      title: 'Mi metodología',
      lead: 'Estás dentro del cilindro azul que gira en el menú. Giralo 360° para recorrer el proceso completo: cada pared es una etapa y termina en un artefacto que la siguiente consume.',
      points: [
        'Tres etapas: discovery, estrategia y automatización.',
        'Un artefacto por etapa: brief, spec, tests, release.',
        'El criterio humano decide en cada corte.'
      ]
    },
    en: {
      kicker: 'The centre of the chart',
      title: 'My methodology',
      lead: 'You are inside the blue cylinder that spins in the menu. Turn it 360° to walk the whole process: every wall is a stage and ends in an artifact the next one consumes.',
      points: [
        'Three stages: discovery, strategy and automation.',
        'One artifact per stage: brief, spec, tests, release.',
        'Human judgment decides at every cut.'
      ]
    }
  },
  {
    id: 'discovery',
    es: {
      kicker: 'Etapa 01',
      title: 'Discovery y research',
      lead: 'Entender el producto antes de escribir un solo caso: qué problema resuelve, para quién y dónde duele.',
      points: [
        'Entrevistas e ideas convertidas en jobs to be done y segmentos.',
        'Un journey con puntos de fricción con nombre y apellido.',
        'Supuestos priorizados por riesgo: qué hay que probar primero.'
      ],
      artifact: 'Brief'
    },
    en: {
      kicker: 'Stage 01',
      title: 'Discovery & research',
      lead: 'Understand the product before writing a single case: what problem it solves, for whom, and where it hurts.',
      points: [
        'Interviews and ideas turned into jobs to be done and segments.',
        'A journey with friction points that have a name.',
        'Assumptions ranked by risk: what to test first.'
      ],
      artifact: 'Brief'
    }
  },
  {
    id: 'strategy',
    es: {
      kicker: 'Etapa 02',
      title: 'Estrategia de testing',
      lead: 'Del brief a una decisión: qué se prueba, con qué riesgo y en qué orden.',
      points: [
        'Arquitectura de información y flujos derivados del brief.',
        'Casos priorizados por riesgo, no por volumen.',
        'Criterios de aceptación que el equipo ejecuta sin preguntar.'
      ],
      artifact: 'Spec'
    },
    en: {
      kicker: 'Stage 02',
      title: 'Test strategy',
      lead: 'From the brief to a decision: what gets tested, at what risk, and in what order.',
      points: [
        'Information architecture and flows derived from the brief.',
        'Cases ranked by risk, not by volume.',
        'Acceptance criteria the team can run without asking.'
      ],
      artifact: 'Spec'
    }
  },
  {
    id: 'automation',
    es: {
      kicker: 'Etapa 03',
      title: 'Automatización agéntica',
      lead: 'Un agente principal de QA coordina subagentes especializados, etapa por etapa.',
      points: [
        'Cada subagente trae sus skills: research, wireframes, review y handoff.',
        'Playwright y Selenium sostienen la regresión; Postman explora la API.',
        'El CI avisa en minutos si algo se rompió, antes del release.'
      ],
      artifact: 'Tests'
    },
    en: {
      kicker: 'Stage 03',
      title: 'Agentic automation',
      lead: 'A main QA agent coordinates specialized subagents, stage by stage.',
      points: [
        'Every subagent brings its own skills: research, wireframes, review and handoff.',
        'Playwright and Selenium hold the regression suite; Postman explores the API.',
        'CI flags breakage in minutes, before the release.'
      ],
      artifact: 'Tests'
    }
  },
  {
    id: 'release',
    es: {
      kicker: 'Cierre del ciclo',
      title: 'Release y aprendizaje',
      lead: 'La última pared cierra el círculo: lo que deja el release vuelve al brief.',
      points: [
        'Diagnóstico antes que solución: qué cambió, en qué entorno, con qué datos.',
        'Reportes que separan el ruido de lo que bloquea el release.',
        'Cada entrega deja una lección que alimenta la próxima etapa.'
      ],
      artifact: 'Release'
    },
    en: {
      kicker: 'Closing the loop',
      title: 'Release & learning',
      lead: 'The last wall closes the circle: what the release leaves behind goes back into the brief.',
      points: [
        'Diagnosis before the fix: what changed, in which environment, with which data.',
        'Reports that separate the noise from what actually blocks the release.',
        'Every delivery leaves a lesson that feeds the next stage.'
      ],
      artifact: 'Release'
    }
  }
];
