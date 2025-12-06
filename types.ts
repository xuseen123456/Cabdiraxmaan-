export enum ImageSize {
  SIZE_1K = '1K',
  SIZE_2K = '2K',
  SIZE_4K = '4K'
}

export interface ColorPaletteItem {
  hex: string;
  name: string;
  usage: string;
}

export interface TypographyConfig {
  headerFont: string;
  bodyFont: string;
  reasoning: string;
}

export interface BrandStrategy {
  brandName: string;
  tagline: string;
  missionStatement: string;
  brandVoice: string[];
  colors: ColorPaletteItem[];
  typography: TypographyConfig;
  logoPrompt: string;
  secondaryMarkPrompt: string;
}

export interface GeneratedImages {
  primaryLogo?: string;
  secondaryMark?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}