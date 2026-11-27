import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Erzeugte Lambda-Bündel und lokale Terraform-Dateien
    "backend/dist/**",
    "infra/.terraform/**",
    "infra/functions/**", // CloudFront-Function-Code (eigene Laufzeit, kein Modul)
  ]),
]);

export default eslintConfig;
