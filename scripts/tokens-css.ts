interface Token {
  name: string;
  value: string;
}

interface FontFile {
  family: string;
  file: string;
  weight: string;
  style?: string;
}

export interface DesignTokens {
  color: { tokens: Token[] };
  type: { fonts: FontFile[]; families: Record<string, string> };
  spacing: { tokens: Token[] };
  radius: { tokens: Token[] };
}

const TOKEN_REFERENCE = /^\{(.+)\}$/;

function customProperty({ name, value }: Token) {
  const reference = TOKEN_REFERENCE.exec(value);
  return `--${name}:${reference ? `var(--${reference[1]})` : value}`;
}

function fontFace({ family, file, weight, style = "normal" }: FontFile) {
  return `@font-face{font-family:"${family}";font-weight:${weight};font-style:${style};font-display:swap;src:url("/${file}") format("woff2")}`;
}

/** The design system ships tokens as JSON; its stylesheet reads them as CSS variables. */
export function tokensToCss(tokens: DesignTokens) {
  const families = Object.entries(tokens.type.families).map(
    ([name, value]) => `--font-${name}:${value}`,
  );
  const properties = [
    ...tokens.color.tokens.map(customProperty),
    ...families,
    ...tokens.spacing.tokens.map(customProperty),
    ...tokens.radius.tokens.map(customProperty),
  ];
  return `:root{${properties.join(";")}}${tokens.type.fonts.map(fontFace).join("")}`;
}
