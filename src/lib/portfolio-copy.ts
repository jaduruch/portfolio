type ProjectCopy = { title: string; category: string; description: string };
type Copy = {
  resume: string; education: string; present: string; fullResume: string;
  educationEntries: { institution: string; qualification: string; start: string; end?: string; startLabel: string; endLabel?: string }[];
  meta: string; skip: string; home: string; navigation: string; language: string;
  projects: string; about: string; contact: string; hero: [string, string];
  bio: string; intro: string; discover: string; focus: string; location: string;
  selected: string; workTitle: string; open: string; aboutTitle: [string, string];
  aboutText: [string, string]; skills: string[]; contactTitle: string;
  contactText: string; github: string; linkedin: string; newTab: string;
  footer: string; top: string; details: Record<string, ProjectCopy>;
};
export const copy: Record<'de' | 'en', Copy> = {
  de: {
    educationEntries: [
      { institution: 'ETH Zürich', qualification: 'Bachelor of Science in Physik', start: '2026-09', startLabel: 'Sep. 2026' },
      { institution: 'Eidgenössische Passerelle Prüfung', qualification: 'Ergänzungsprüfung Passerelle', start: '2026-08', startLabel: 'Aug. 2026', end: '2026-08', endLabel: 'Aug. 2026' },
      { institution: 'Berufsmaturitätsschule', qualification: 'Berufsmaturität, Ausrichtung TALS (Technik, Architektur, Life Sciences)', start: '2025-08', startLabel: 'Aug. 2025', end: '2026-07', endLabel: 'Juli 2026' },
      { institution: 'TBZ Technische Berufsschule Zürich', qualification: 'Ausbildung zur Elektronikerin EFZ', start: '2021-08', startLabel: 'Aug. 2021', end: '2025-08', endLabel: 'Aug. 2025' }
    ],
    resume: 'Lebenslauf', education: 'Ausbildung', present: 'Heute', fullResume: 'Vollständiges Profil auf LinkedIn',
    meta: 'Das Portfolio von Jana Ruch: interaktive Webprojekte zwischen Mathematik, Gestaltung und Informatik.',
    skip: 'Zum Inhalt', home: 'Startseite', navigation: 'Hauptnavigation', language: 'Sprache wählen',
    projects: 'Projekte', about: 'Über mich', contact: 'Kontakt',
    hero: ['Komplexe Ideen.', 'Einfach erlebbar.'],
    bio: 'Ich entwickle interaktive Erlebnisse, die komplexe Ideen greifbar machen.',
    intro: 'An der Schnittstelle von Code, Gestaltung und Neugier.',
    discover: 'Meine Projekte entdecken', focus: 'Mathematik · Informatik · Interaktion', location: 'Winterthur, Schweiz',
    selected: 'Ausgewählte Arbeiten', workTitle: 'Ideen zum Anklicken.', open: 'Projekt öffnen',
    aboutTitle: ['Neugier ist mein', 'Ausgangspunkt.'],
    aboutText: [
      'Mich interessiert, wie Dinge funktionieren — und wie man sie verständlich macht. In meinen Webprojekten verbinde ich mathematische und informatische Themen mit interaktiven Visualisierungen.',
      'So entstehen kleine Werkzeuge und Experimente, die zum Ausprobieren einladen. Denn manchmal versteht man eine Idee am besten, wenn man selbst etwas bewegen kann.'
    ],
    skills: ['Webentwicklung', 'Visualisierung', 'Interaktives Lernen'],
    contactTitle: 'Eine Idee im Kopf?', contactText: 'Ich freue mich über Austausch zu Code, Gestaltung und neuen Perspektiven.',
    github: 'Auf GitHub vorbeischauen', linkedin: 'Auf LinkedIn vernetzen', newTab: 'öffnet in einem neuen Tab',
    footer: 'Mit Neugier entwickelt.', top: 'Nach oben',
    details: {
      'matrix-playground': { title: 'Matrizen-Spielplatz', category: 'Mathematik · Interaktive Visualisierung', description: 'Abstrakte Mathematik wird sichtbar: Matrizen verändern Gitter, Vektoren und Räume in zwei und drei Dimensionen.' },
      'scientific-calculator': { title: 'Wissenschaftlicher Taschenrechner', category: 'Werkzeug · Mathematik', description: 'Ein Ort für mathematische Fragen. Ausdrücke auswerten, Gleichungen lösen und mit Vektoren und Matrizen rechnen.' },
      'color-spaces': { title: 'Farbräume in 3D', category: 'Farbe · 3D-Exploration', description: 'Farbe aus einer anderen Perspektive. RGB, HSL und weitere Farbmodelle als dreidimensionale Räume erkunden.' },
      'led-sorting-algorithms': { title: 'LED-Sortieralgorithmen', category: 'Informatik · Algorithmen', description: 'Ordnung entsteht Schritt für Schritt. Sortieralgorithmen auf einem LED-Streifen beobachten und vergleichen.' },
      calcphysics: { title: 'calcPhysics', category: 'Physik · Rechner & Theorie', description: 'Physikalische Grössen berechnen, Formeln nachvollziehen und Modelle erkunden — von Mechanik und Thermodynamik bis zur modernen Physik.' },
      elecalculate: { title: 'Elecalculate', category: 'Elektronik · Elektrotechnik', description: 'Rechner und Nachschlagewerk für die Elektronik-Lehre. Die Inhalte werden heute in calcPhysics weitergeführt.' }
    }
  },
  en: {
    educationEntries: [
      { institution: 'ETH Zurich', qualification: 'Bachelor of Science in Physics', start: '2026-09', startLabel: 'Sep 2026' },
      { institution: 'Swiss Federal University Entrance Examination', qualification: 'Supplementary university entrance examination (Passerelle)', start: '2026-08', startLabel: 'Aug 2026', end: '2026-08', endLabel: 'Aug 2026' },
      { institution: 'Vocational Baccalaureate School', qualification: 'Federal Vocational Baccalaureate — Technology, Architecture and Life Sciences', start: '2025-08', startLabel: 'Aug 2025', end: '2026-07', endLabel: 'Jul 2026' },
      { institution: 'TBZ — Zurich Technical Vocational School', qualification: 'Apprenticeship in Electronics', start: '2021-08', startLabel: 'Aug 2021', end: '2025-08', endLabel: 'Aug 2025' }
    ],
    resume: 'Resume', education: 'Education', present: 'Present', fullResume: 'Full profile on LinkedIn',
    meta: 'Jana Ruch’s portfolio: interactive web projects exploring mathematics, design and computing.',
    skip: 'Skip to content', home: 'Home', navigation: 'Main navigation', language: 'Choose language',
    projects: 'Projects', about: 'About me', contact: 'Contact',
    hero: ['Complex ideas.', 'Made tangible.'],
    bio: 'I build interactive experiences that make complex ideas tangible.',
    intro: 'Where code, design and curiosity meet.',
    discover: 'Explore my projects', focus: 'Mathematics · Computing · Interaction', location: 'Winterthur, Switzerland',
    selected: 'Selected work', workTitle: 'Ideas you can explore.', open: 'Open project',
    aboutTitle: ['It all starts', 'with curiosity.'],
    aboutText: [
      'I’m interested in how things work — and how to make them understandable. My web projects combine mathematics and computing with interactive visualisations.',
      'The result is a collection of small tools and experiments that invite exploration. Sometimes the best way to understand an idea is to move things around yourself.'
    ],
    skills: ['Web development', 'Visualisation', 'Interactive learning'],
    contactTitle: 'Have an idea in mind?', contactText: 'I’d love to exchange ideas about code, design and new perspectives.',
    github: 'Explore my GitHub', linkedin: 'Connect on LinkedIn', newTab: 'opens in a new tab',
    footer: 'Built with curiosity.', top: 'Back to top',
    details: {
      'matrix-playground': { title: 'Matrix playground', category: 'Mathematics · Interactive visualisation', description: 'Abstract mathematics made visible: see how matrices transform grids, vectors and spaces in two and three dimensions.' },
      'scientific-calculator': { title: 'Scientific calculator', category: 'Tool · Mathematics', description: 'A place for mathematical questions. Evaluate expressions, solve equations and calculate with vectors and matrices.' },
      'color-spaces': { title: 'Color spaces in 3D', category: 'Colour · 3D exploration', description: 'A different perspective on colour. Explore RGB, HSL and other colour models as three-dimensional spaces.' },
      'led-sorting-algorithms': { title: 'LED sorting algorithms', category: 'Computing · Algorithms', description: 'Order emerges step by step. Watch and compare sorting algorithms on a strip of LEDs.' },
      calcphysics: { title: 'calcPhysics', category: 'Physics · Calculators & theory', description: 'Calculate physical quantities, follow formulas and explore models — from mechanics and thermodynamics to modern physics.' },
      elecalculate: { title: 'Elecalculate', category: 'Electronics · Electrical engineering', description: 'Calculators and reference material for electronics training. Its content is now maintained in calcPhysics.' }
    }
  }
};
