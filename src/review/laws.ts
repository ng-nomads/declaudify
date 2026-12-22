/** The five categories of the laws of UX, in the order of laws.md. */
export const CATEGORY_KEYS = ['choices', 'memory', 'layout', 'expectations', 'interaction'] as const;
export type CategoryKey = (typeof CATEGORY_KEYS)[number];

/** One law of UX and its category. */
export interface LawInfo {
  law: string;
  category: CategoryKey;
}

/** The 30 laws of UX. One source of truth: a test checks it against the tables of skill-review/references/laws.md. */
export const LAWS: readonly LawInfo[] = [
  { law: "Hick's Law", category: 'choices' },
  { law: 'Choice Overload', category: 'choices' },
  { law: "Occam's Razor", category: 'choices' },
  { law: 'Pareto Principle', category: 'choices' },
  { law: "Tesler's Law", category: 'choices' },
  { law: "Miller's Law", category: 'memory' },
  { law: 'Chunking', category: 'memory' },
  { law: 'Working Memory', category: 'memory' },
  { law: 'Cognitive Load', category: 'memory' },
  { law: 'Selective Attention', category: 'memory' },
  { law: 'Serial Position Effect', category: 'memory' },
  { law: 'Von Restorff Effect', category: 'memory' },
  { law: 'Zeigarnik Effect', category: 'memory' },
  { law: 'Law of Proximity', category: 'layout' },
  { law: 'Law of Common Region', category: 'layout' },
  { law: 'Law of Similarity', category: 'layout' },
  { law: 'Law of Uniform Connectedness', category: 'layout' },
  { law: 'Law of Prägnanz', category: 'layout' },
  { law: 'Aesthetic-Usability Effect', category: 'layout' },
  { law: "Jakob's Law", category: 'expectations' },
  { law: 'Mental Model', category: 'expectations' },
  { law: 'Paradox of the Active User', category: 'expectations' },
  { law: "Postel's Law", category: 'expectations' },
  { law: 'Cognitive Bias', category: 'expectations' },
  { law: "Fitts's Law", category: 'interaction' },
  { law: 'Doherty Threshold', category: 'interaction' },
  { law: 'Goal-Gradient Effect', category: 'interaction' },
  { law: 'Flow', category: 'interaction' },
  { law: "Parkinson's Law", category: 'interaction' },
  { law: 'Peak-End Rule', category: 'interaction' },
];

/** Tells if a name is one of the 30 laws. */
export function findLaw(name: string): LawInfo | undefined {
  return LAWS.find((entry) => entry.law === name);
}
