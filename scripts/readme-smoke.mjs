import { spawnSync } from "node:child_process";
import {
  mkdir,
  mkdtemp,
  readFile,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const readme = await readFile(join(root, "README.md"), "utf8");
const executable = [...readme.matchAll(/```typescript\n([\s\S]*?)```/gu)]
  .map((match) => match[1])
  .filter((source) => source?.includes('from "@stll/stdnum'));

const expectedExecutableExamples = 6;
if (executable.length !== expectedExecutableExamples) {
  throw new Error(
    `README executable example count drifted: ${String(executable.length)} != ${String(expectedExecutableExamples)}`,
  );
}

const temporary = await mkdtemp(join(root, "scripts", ".readme-smoke-"));
try {
  // Exercise the same export maps a consumer uses without rewriting examples.
  const scope = join(temporary, "node_modules", "@stll");
  await mkdir(scope, { recursive: true });
  for (const name of ["stdnum", "stdnum-wasm"]) {
    await symlink(join(root, "packages", name), join(scope, name), "junction");
  }
  for (const [index, source] of executable.entries()) {
    const path = join(temporary, `example-${String(index)}.ts`);
    await writeFile(path, source);
    const result = spawnSync("bun", [path], {
      cwd: root,
      encoding: "utf8",
    });
    if (result.status !== 0) {
      throw new Error(
        `README TypeScript example ${String(index + 1)} failed:\n${result.stderr}`,
      );
    }
  }
} finally {
  await rm(temporary, { recursive: true, force: true });
}

console.log(
  `README smoke passed (${String(executable.length)} executable TypeScript examples).`,
);
