/** Copy shown in the carousel slides and in the detail section.
    Spanish ships as the flat fields; `en` mirrors them for the EN switch
    (titles are product names and stay identical in both languages). */
export const PROJECTS = [
  {
    slug: 'jira-trace-mapper',
    title: 'Jira Trace Mapper',
    accent: '#2bff88',
    icon: 'kanban',
    feature:
      'Es el tablero que arma la cadena completa —historia, ATP, ATR y caso de test— en cinco vistas y muestra de un pantallazo qué está cubierto, qué falta y dónde se corta la trazabilidad antes del release.',
    idea:
      'La idea: auditar la trazabilidad entre historias, tests y releases a mano era un examen manual de horas que solo se hacía en la semana del release. Automatice esa auditoría con un dashboard de 5 vistas sobre un pipeline de una sola orden.',
    problems:
      'Los huecos entre Story, ATP, ATR y TC se descubrían recién en la semana del release; la auditoría manual tomaba 2-3 horas por sprint.',
    demo: '/assets/media/video/jira-trace-mapper-hero.mp4',
    poster: '/assets/media/img/demo-jira-trace-mapper.jpg',
    repo: 'https://github.com/Lucas-Nahuel-Pinto/jira-trace-mapper',
    en: {
      feature:
        'It is the dashboard that assembles the full chain —story, ATP, ATR and test case— in five views and shows at a glance what is covered, what is missing and where traceability breaks before the release.',
      idea:
        'The idea: auditing traceability between stories, tests and releases by hand was a hours-long manual exercise only done in release week. I automated that audit with a 5-view dashboard over a single-command pipeline.',
      problems:
        'Gaps between Story, ATP, ATR and TC only surfaced in release week; the manual audit took 2-3 hours per sprint.'
    }
  },
  {
    slug: 'qa-flow-checker',
    title: 'QA Flow Checker',
    accent: '#facc15',
    icon: 'clipboard',
    feature:
      'Es la referencia navegable del proceso: cinco checklists autocontenidos —uno por fase del sprint— que convierten cada etapa en pasos y preguntas concretas, para que cualquier QA sepa qué hacer sin depender de la memoria de quien estaba de guardia.',
    idea:
      'La idea nació cuando el flujo de QA empezó a crecer más rápido que la forma de documentarlo: cada fase del sprint improvisaba su rutina. Convertí eso en cinco checklists navegables, autocontenidos, que convierten cada fase en preguntas concretas que cualquier QA puede seguir sin contexto previo.',
    problems:
      'El refinamiento dependía de la memoria de quien estaba de guardia; el testing variaba según la carga del día; la regression terminaba siendo un smoke a última hora. Sin punto único de verdad, la calidad dependía de quién hacía el trabajo, no del proceso.',
    demo: '/assets/media/video/qa-flow-checker-hero.mp4',
    poster: '/assets/media/img/demo-qa-flow-checker.jpg',
    repo: 'https://github.com/Lucas-Nahuel-Pinto/qa-flow-checker',
    en: {
      feature:
        'It is the navigable reference for the process: five self-contained checklists —one per sprint phase— that turn each stage into concrete steps and questions, so any QA knows what to do without relying on the memory of whoever was on duty.',
      idea:
        'The idea was born when the QA flow started growing faster than the way it was documented: every sprint phase improvised its own routine. I turned that into five navigable, self-contained checklists that turn each phase into concrete questions any QA can follow without prior context.',
      problems:
        'Refinement depended on the memory of whoever was on duty; testing varied with the day’s load; regression ended up being a rushed smoke test at the last hour. Without a single source of truth, quality depended on who did the work, not on the process.'
    }
  },
  {
    slug: 'harness-tweaker',
    title: 'Harness Tweaker',
    accent: '#ff3355',
    icon: 'sliders',
    feature:
      'Es la consola de experimentación del arnés: deja variar una sola pieza —modelo, skills o subagentes—, ver el diff antes de aplicar y revertir en un clic, para comparar configuraciones sin editar archivos a mano.',
    idea:
      'La idea: ajustar un arnés de agentes obligaba a editar archivos a mano y probar de nuevo, sin forma de comparar configuraciones ni volver atrás. Armé una herramienta que deja variar un arnés a la vez —modelo, skills, subagentes— con vista previa del cambio y reversión en un clic.',
    problems:
      'Cada ajuste al arnés era a ciegas: sin diff no se sabía qué cambió, y sin reversión un experimento malo costaba una tarde entera de retrabajo.',
    demo: '/assets/media/video/harness-manager-hero.mp4',
    poster: '/assets/media/img/demo-agents-manager.jpg',
    repo: 'https://github.com/Lucas-Nahuel-Pinto/harness-tweaker',
    en: {
      feature:
        'It is the harness experimentation console: it lets you vary one piece at a time —model, skills or subagents—, see the diff before applying and revert in one click, to compare configurations without editing files by hand.',
      idea:
        'The idea: tweaking an agent harness meant editing files by hand and testing again, with no way to compare configurations or roll back. I built a tool that varies one harness at a time —model, skills, subagents— with a preview of the change and one-click revert.',
      problems:
        'Every harness tweak was blind: without a diff you could not tell what changed, and without a revert a bad experiment cost a whole afternoon of rework.'
    }
  },
  {
    slug: 'agents-manager',
    title: 'Agents Manager',
    accent: '#9b5cff',
    icon: 'code',
    feature:
      'Es el panel central de operación: lee el arnés instalado por un canal cifrado y permite apagar MCPs, cambiar modelos y correr scripts con diff, confirmación y escritura atómica, todo desde un solo lugar.',
    idea:
      'Gestionar un arnés de agentes significaba editar archivos a mano: MCPs que nadie apagaba, modelos heredados por costumbre y scripts que solo el autor sabía correr. Construi un dashboard online que lee el arnés por un canal cifrado y administra cada accion con diff, confirmacion y escritura atomica.',
    problems:
      'Los MCPs quedaban sin control, los modelos se heredaban por costumbre y los scripts eran opacos: sin panorama de lo instalado, la operacion del arnés dependia del autor.',
    // No hero video and no public repository yet: the orange field carries the
    // slide and the actions row stays empty.
    en: {
      feature:
        'It is the central operations panel: it reads the installed harness over an encrypted channel and lets you turn MCPs off, swap models and run scripts with diff, confirmation and atomic writes, all from one place.',
      idea:
        'Managing an agent harness meant editing files by hand: MCPs nobody ever turned off, models inherited out of habit, and scripts only the author knew how to run. I built an online dashboard that reads the harness over an encrypted channel and administers every action with diff, confirmation and atomic writes.',
      problems:
        'MCPs went uncontrolled, models were inherited out of habit, and scripts were opaque: with no view of what was installed, operating the harness depended on its author.'
    }
  }
];
