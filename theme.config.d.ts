export interface ColorSwatch {
  light: string;
  dark: string;
}

export interface ThemeColors {
  primary: ColorSwatch;
  background: ColorSwatch;
  surface: ColorSwatch;
  foreground: ColorSwatch;
  muted: ColorSwatch;
  border: ColorSwatch;
  success: ColorSwatch;
  warning: ColorSwatch;
  error: ColorSwatch;
  gold: ColorSwatch;
  sage: ColorSwatch;
  clay: ColorSwatch;
  pine: ColorSwatch;
  ivory: ColorSwatch;
  tint: ColorSwatch;
}

export declare const themeColors: ThemeColors;
