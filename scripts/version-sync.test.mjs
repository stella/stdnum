import { expect, test } from "bun:test";

import { withCargoVersion } from "./version-sync.mjs";

test("release sync preserves policy ownership and all other Cargo fields", async () => {
  const source = await Bun.file("Cargo.toml").text();
  const document = Bun.TOML.parse(source);
  const original = document.workspace.package.version;
  const next = "42.0.0-rc.1";
  const updated = withCargoVersion(source, next);
  document.workspace.package.version = next;
  expect(Bun.TOML.parse(updated)).toEqual(document);
  expect(withCargoVersion(updated, next)).toBe(updated);
  expect(withCargoVersion(updated, original)).toBe(source);
});

test("missing workspace version never becomes an implicit release", () => {
  const source = '[package]\nversion = "1.0.0"';
  const update = () => withCargoVersion(source, "2.0.0");
  expect(update).toThrow("workspace.package.version");
});
