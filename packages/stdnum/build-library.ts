/// <reference types="bun-types" />

import { rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
const entries = [...new Bun.Glob("src/**/*.ts").scanSync({ onlyFiles: true })]
  .filter((file) => !file.endsWith(".d.ts") && !file.includes("/__test__/"))
  .toSorted();
const result = await Bun.build({
  entrypoints: entries,
  root: "src",
  outdir: "dist",
  target: "node",
  packages: "external",
  external: ["./index.cjs"],
  splitting: true,
  dts: true,
  tsconfig: "tsconfig.build.json",
  sourcemap: "linked",
  plugins: [
    {
      name: "stdnum-runtime",
      setup(build) {
        // The build-time tsconfig points to Node. Keep the condition for
        // consuming bundlers so browser validators share their WASM binding.
        build.onResolve({ filter: /^#stdnum-runtime$/u }, ({ path }) => ({
          path,
          external: true,
        }));
      },
    },
  ],
});
// Bun can omit typed bundles while still emitting JS and declarations.
if (result.logs.length > 0)
  throw new AggregateError(result.logs, "Library build diagnostics");
const imports = new Set<string>();
const scanner = new Bun.Transpiler({ loader: "js" });
for (const artifact of result.outputs) {
  if (artifact.kind !== "entry-point" && artifact.kind !== "chunk") continue;
  for (const { path } of scanner.scanImports(await artifact.text())) {
    imports.add(path);
  }
}
for (const path of ["#stdnum-runtime", "../index.cjs", "@stll/stdnum-wasm"]) {
  if (!imports.has(path)) throw new Error(`Missing external import ${path}`);
}
