import { readFile, writeFile } from "node:fs/promises";

const source = new URL("../tokens.json", import.meta.url);
const output = new URL("../app/design-tokens.css", import.meta.url);
const { colors, containers, spacing, radii, shadows, typography } = JSON.parse(
  await readFile(source, "utf8"),
);
const tokenName = /^[a-z][a-z0-9-]*$/;
const tokenLength = /^\d+(?:\.\d+)?(?:px|rem)$/;

const colorDeclarations = Object.entries(colors).map(([name, value]) => {
  if (
    !tokenName.test(name) ||
    typeof value !== "string" ||
    !/^#[0-9a-f]{6}$/i.test(value)
  ) {
    throw new Error(`Token de color inválido en tokens.json: ${name}`);
  }

  return `  --color-${name}: ${value};`;
});

function lengthDeclarations(namespace, tokens) {
  return Object.entries(tokens).map(([name, value]) => {
    if (
      !tokenName.test(name) ||
      typeof value !== "string" ||
      !tokenLength.test(value)
    ) {
      throw new Error(`Token ${namespace}-${name} inválido en tokens.json`);
    }

    return `  --${namespace}-${name}: ${value};`;
  });
}

const shadowDeclarations = Object.entries(shadows).map(([name, value]) => {
  if (
    !tokenName.test(name) ||
    typeof value !== "string" ||
    !value.trim() ||
    /[;{}\r\n]/.test(value)
  ) {
    throw new Error(`Token de sombra inválido en tokens.json: ${name}`);
  }

  return `  --shadow-${name}: ${value};`;
});

const typographyDeclarations = Object.entries(typography.styles).flatMap(
  ([name, style]) => {
    if (
      !tokenName.test(name) ||
      !Object.hasOwn(typography.families, style.fontFamily) ||
      typeof style.fontSize !== "string" ||
      !Number.isInteger(style.fontWeight) ||
      !["number", "string"].includes(typeof style.lineHeight)
    ) {
      throw new Error(`Token de tipografía inválido en tokens.json: ${name}`);
    }

    const prefix = `  --text-${name}`;
    const declarations = [
      `${prefix}: ${style.fontSize};`,
      `${prefix}--font-weight: ${style.fontWeight};`,
      `${prefix}--line-height: ${style.lineHeight};`,
    ];

    if (style.letterSpacing !== undefined) {
      declarations.push(`${prefix}--letter-spacing: ${style.letterSpacing};`);
    }

    return declarations;
  },
);

const css = [
  "/* Generado desde tokens.json. Actualizar con npm run tokens:generate. */",
  "@theme static {",
  ...colorDeclarations,
  "",
  ...lengthDeclarations("container", containers),
  ...lengthDeclarations("spacing", spacing),
  "",
  ...lengthDeclarations("radius", radii),
  ...shadowDeclarations,
  "",
  ...typographyDeclarations,
  "}",
  "",
].join("\n");

if (process.argv.includes("--check")) {
  const current = await readFile(output, "utf8").catch((error) => {
    if (error.code === "ENOENT") return "";
    throw error;
  });

  if (current !== css) {
    console.error("Actualizá app/design-tokens.css con npm run tokens:generate.");
    process.exitCode = 1;
  }
} else {
  await writeFile(output, css);
}
