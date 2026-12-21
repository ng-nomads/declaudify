/** One CSS custom property of the project. */
export interface Token {
  name: string;
  value: string;
}

/** What declaudify knows about the project design system. */
export interface ProjectFacts {
  dir: string;
  angularMajor: number | null;
  /** A full component library, for example "Angular Material". Null when none, or when only the CDK is there. */
  library: string | null;
  hasCdk: boolean;
  styling: string | null;
  styleFiles: string[];
  /** The first 24 tokens. */
  tokens: Token[];
  tokenCount: number;
  fonts: string[];
  theme: string | null;
  /** All hex colors (lowercase) that the project defines as its own tokens. */
  tokenHexes: Set<string>;
  hasDesignSystem: boolean;
  /** No package.json, or no source files under src. */
  isNewProject: boolean;
}
