export type IconName = 'atom' | 'led' | 'circuit' | 'github' | 'instagram' | 'tiktok' | 'globe' | 'sun' | 'moon' | 'monitor' | 'pin';
export type ExternalUrl = `https://${string}`;
export interface Project {
  id: string;
  title: string;
  description: string;
  icon?: IconName;
  image?: { src: string; alt: string };
  websiteUrl?: ExternalUrl;
  githubUrl?: ExternalUrl;
  demoUrl?: ExternalUrl;
  featured?: boolean;
  category?: 'current' | 'other';
  visible?: boolean;
  order: number;
}
export interface SocialLink { label: string; icon: IconName; url?: ExternalUrl }
export const profile = {
  name: 'Jana Ruch',
  bio: 'Ich entwickle interaktive Erlebnisse, die komplexe Ideen greifbar machen.',
  location: 'Winterthur, Switzerland',
  // Add a local image to static/ and set its path here, e.g. '/profile.webp'.
  image: undefined as string | undefined
};
// Leave a URL undefined to hide its social link.
export const socials: SocialLink[] = [
  { label: 'GitHub', icon: 'github', url: 'https://github.com/jaduruch/applets' }
];
export const projects: Project[] = [
  { id: 'matrix-playground', title: 'Matrix playground', description: 'See how matrices transform grids, vectors and volumes in two and three dimensions.', icon: 'atom', websiteUrl: 'https://jaduruch.github.io/applets/matrix-playground/', visible: true, order: 2 },
  { id: 'scientific-calculator', title: 'Scientific calculator', description: 'Evaluate expressions, solve equations and calculate with vectors and matrices.', icon: 'circuit', websiteUrl: 'https://jaduruch.github.io/applets/scientific-calculator/', visible: true, order: 3 },
  { id: 'color-spaces', title: 'Color spaces in 3D', description: 'Explore three-dimensional colour models.', icon: 'atom', websiteUrl: 'https://jaduruch.github.io/applets/color-spaces/', visible: true, order: 4 },
  { id: 'led-sorting-algorithms', title: 'LED Sorting Algorithms', description: 'Compare sorting algorithms on a strip of LEDs.', icon: 'led', websiteUrl: 'https://jaduruch.github.io/applets/led-sorting-algorithms/', visible: true, order: 5 },
  { id: 'calcphysics', title: 'calcPhysics', description: 'Physics calculators, formulas and theory.', icon: 'atom', websiteUrl: 'https://calcphysics.com/', githubUrl: 'https://github.com/jaduruch/calcPhysics', visible: true, order: 0 },
  { id: 'elecalculate', title: 'Elecalculate', description: 'Calculators for electronics and electrical engineering.', icon: 'circuit', websiteUrl: 'https://elecalculate.com/', githubUrl: 'https://github.com/jaduruch/elecalculate', visible: true, order: 1 }
];
export function projectLinks(project: Project) {
  return [
    { label: 'Website', url: project.websiteUrl, icon: 'globe' as IconName },
    { label: 'Interactive applet', url: project.demoUrl, icon: 'led' as IconName },
    { label: 'Source code', url: project.githubUrl, icon: 'github' as IconName }
  ].filter((link): link is typeof link & { url: ExternalUrl } => Boolean(link.url));
}

// Public profile confirmed by the portfolio owner.
export const linkedinUrl = 'https://www.linkedin.com/in/jana-ruch-b4a4451b7/';
