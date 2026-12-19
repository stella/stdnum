import { $ } from "bun";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const repoRoot = join(import.meta.dir, "..");
const output = join(repoRoot, "packages", "stdnum-wasm", "native");
mkdirSync(output, { recursive: true });

const wasm = join(
  repoRoot,
  "target",
  "wasm32-unknown-unknown",
  "release",
  "stella_stdnum_wasm.wasm",
);
await $`cargo build -p stella-stdnum-wasm --target wasm32-unknown-unknown --release --locked`.cwd(
  repoRoot,
);
await $`wasm-bindgen ${wasm} --target web --out-dir ${output} --out-name stella_stdnum_wasm --typescript`.cwd(
  repoRoot,
);
