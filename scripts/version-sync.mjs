#!/usr/bin/env bun

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

import { RUNTIME_MANIFESTS } from "./changeset-policy.ts";

const ROOT = path.resolve(import.meta.dir, "..");
const VERSION_PATTERN =
  /^[0-9]+\.[0-9]+\.[0-9]+(?:-(?:alpha|beta|rc)\.[0-9]+)?$/;
const STANDALONE_CARGO_MANIFESTS = [
  "crates/stdnum-wasm-size-fixture/Cargo.toml",
];
const repoPath = (...segments) => path.join(ROOT, ...segments);

const readJson = (filePath) => JSON.parse(fs.readFileSync(filePath, "utf8"));

const FIXED_DEPENDENCIES = new Set(
  [...RUNTIME_MANIFESTS].map((file) => readJson(repoPath(file)).name),
);

const writeJson = (filePath, value) => {
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
};

const readVersion = () => fs.readFileSync(repoPath("VERSION"), "utf8").trim();

const writeVersion = (version) => {
  fs.writeFileSync(repoPath("VERSION"), `${version}\n`);
};

const cargoMetadata = (manifest) =>
  JSON.parse(
    execFileSync(
      "cargo",
      [
        "metadata",
        "--locked",
        "--manifest-path",
        repoPath(manifest),
        "--format-version",
        "1",
      ],
      { encoding: "utf8" },
    ),
  );

const syncStandaloneCargoLocks = () => {
  for (const manifest of STANDALONE_CARGO_MANIFESTS) {
    execFileSync(
      "cargo",
      ["generate-lockfile", "--manifest-path", repoPath(manifest)],
      { stdio: "inherit" },
    );
  }
};

const cargoManifestPath = repoPath("Cargo.toml");

const readWorkspace = (source) => {
  const document = Bun.TOML.parse(source);
  if (typeof document.workspace?.package?.version !== "string") {
    throw new Error("Missing workspace.package.version in Cargo.toml");
  }
  return document;
};

export const withCargoVersion = (source, version) => {
  const document = readWorkspace(source);
  document.workspace.package.version = version;
  // The Rust policy generator records ownership in the leading comments.
  const header = source.match(/^(?:[ \t]*(?:#[^\n]*)?\n)*/u)[0];
  return header + Bun.TOML.stringify(document);
};

const syncVersion = (version) => {
  const source = fs.readFileSync(cargoManifestPath, "utf8");
  const cargo = withCargoVersion(source, version);
  writeVersion(version);
  for (const packageFile of RUNTIME_MANIFESTS) {
    const packageJsonPath = repoPath(packageFile);
    const manifest = readJson(packageJsonPath);
    manifest.version = version;
    for (const dependencyField of [
      "dependencies",
      "optionalDependencies",
      "peerDependencies",
    ]) {
      const dependencies = manifest[dependencyField];
      if (dependencies == null) continue;
      for (const dependency of Object.keys(dependencies)) {
        if (FIXED_DEPENDENCIES.has(dependency)) {
          dependencies[dependency] = version;
        }
      }
    }
    writeJson(packageJsonPath, manifest);
  }
  fs.writeFileSync(cargoManifestPath, cargo);
  syncStandaloneCargoLocks();
};

const checkVersion = (version) => {
  const cargoVersion = readWorkspace(fs.readFileSync(cargoManifestPath, "utf8"))
    .workspace.package.version;
  const mismatches = [];

  if (readVersion() !== version) {
    mismatches.push(`${repoPath("VERSION")}: expected ${version}`);
  }
  for (const packageFile of RUNTIME_MANIFESTS) {
    const packageJsonPath = repoPath(packageFile);
    const manifest = readJson(packageJsonPath);
    if (manifest.version !== version) {
      mismatches.push(
        `${packageJsonPath}: version=${manifest.version}; expected ${version}`,
      );
    }
    for (const dependencyField of [
      "dependencies",
      "optionalDependencies",
      "peerDependencies",
    ]) {
      const dependencies = manifest[dependencyField];
      if (dependencies == null) continue;
      for (const [dependency, dependencyVersion] of Object.entries(
        dependencies,
      )) {
        if (
          FIXED_DEPENDENCIES.has(dependency) &&
          dependencyVersion !== version
        ) {
          mismatches.push(
            `${packageJsonPath}: ${dependency}=${dependencyVersion}; expected ${version}`,
          );
        }
      }
    }
  }
  if (cargoVersion !== version) {
    mismatches.push(
      `${cargoManifestPath}: workspace.package.version=${cargoVersion}; expected ${version}`,
    );
  }
  for (const manifest of STANDALONE_CARGO_MANIFESTS) {
    const core = cargoMetadata(manifest).packages.find(
      ({ name }) => name === "stella-stdnum-core",
    );
    if (core?.version !== version) {
      mismatches.push(
        `${repoPath(manifest)}: stella-stdnum-core=${core?.version ?? "missing"}; expected ${version}`,
      );
    }
  }

  if (mismatches.length === 0) {
    return;
  }

  console.error("Version drift detected:");
  for (const mismatch of mismatches) {
    console.error(`- ${mismatch}`);
  }
  process.exit(1);
};

const main = () => {
  const [command, ...args] = Bun.argv.slice(2);
  if (command !== "sync" && command !== "check" && command !== "changeset") {
    throw new Error(
      "Usage: bun scripts/version-sync.mjs <changeset|sync|check> [--version <semver> | --tag <git-tag>]",
    );
  }
  const { values } = parseArgs({
    args,
    options: { version: { type: "string" }, tag: { type: "string" } },
  });
  if (Object.keys(values).length > (command === "changeset" ? 0 : 1)) {
    throw new Error("Specify a single version source");
  }
  const version =
    command === "changeset"
      ? readJson(repoPath("packages/stdnum/package.json")).version
      : (values.version ?? values.tag?.replace(/^v/, "") ?? readVersion());
  if (typeof version !== "string" || !VERSION_PATTERN.test(version)) {
    throw new Error(`Invalid stdnum version '${version}'`);
  }
  if (command !== "check") {
    syncVersion(version);
    return;
  }
  checkVersion(version);
};

if (import.meta.main) main();
