# @stll/stdnum

## 2.3.5

### Patch Changes

- [#361](https://github.com/stella/stdnum/pull/361) [`b7556b7`](https://github.com/stella/stdnum/commit/b7556b7e816e02c2331841fe53eb19d69518079f) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Resolve the shared runtime to its typed source in Bun AOT builds.

## 2.3.4

No changes in this release.

## 2.3.3

### Patch Changes

- [#349](https://github.com/stella/stdnum/pull/349) [`0fcbc93`](https://github.com/stella/stdnum/commit/0fcbc93ca01adaa756d2db3d749913146aa23e44) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Build the native and WebAssembly validators with Rust 1.100.1.

- [#238](https://github.com/stella/stdnum/pull/238) [`aa1c502`](https://github.com/stella/stdnum/commit/aa1c502d2e69d1ff875267b6fc94b132b91f11ef) Thanks [@jan-kubica](https://github.com/jan-kubica)! - License the npm and Python packages under Apache-2.0 and update the published license metadata.

- [#354](https://github.com/stella/stdnum/pull/354) [`4c5352d`](https://github.com/stella/stdnum/commit/4c5352dca939ea6ee913f32b0b5675c4a69b84a5) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Borrow unchanged inputs and wallet candidates in named identifier validation.

- [#344](https://github.com/stella/stdnum/pull/344) [`bdf1c71`](https://github.com/stella/stdnum/commit/bdf1c71872d19a3b478e9a208e2854bca532c12b) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Build the native and WebAssembly ESM packages with Bun and resolve validator subpaths through the generated module tree.

- [#334](https://github.com/stella/stdnum/pull/334) [`b10c8b2`](https://github.com/stella/stdnum/commit/b10c8b248d6ebf31f55a2df1c89d9c550f31cbfe) Thanks [@dependabot](https://github.com/apps/dependabot)! - Refresh Rust dependencies in Cargo.lock.

- [#308](https://github.com/stella/stdnum/pull/308) [`bdf5a5d`](https://github.com/stella/stdnum/commit/bdf5a5d224654584337ab535f99982007cc7db2c) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Refresh Rust supporting dependencies while preserving the public validation API and the established WebAssembly size profile.

- [#250](https://github.com/stella/stdnum/pull/250) [`2bd7e1d`](https://github.com/stella/stdnum/commit/2bd7e1de10cde66853acd1e05d806f4ace6802e0) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Update the napi, pyo3, wasm-bindgen and thiserror crates.

- [#302](https://github.com/stella/stdnum/pull/302) [`45e5f5c`](https://github.com/stella/stdnum/commit/45e5f5c1d5dd0127a8abf8ae40aea270229ef445) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Update the napi crates.

- [#315](https://github.com/stella/stdnum/pull/315) [`d880dd3`](https://github.com/stella/stdnum/commit/d880dd3988b3ac5deae35951b1391d2e992da801) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Reject Estonian personal ID codes (isikukood) whose birth date is in the future, as Danish CPR and Norwegian birth numbers already are.

- [#351](https://github.com/stella/stdnum/pull/351) [`7708d77`](https://github.com/stella/stdnum/commit/7708d77cec1fc5d9728351acad06f78ffa95cee9) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Expose typed sources for Bun ahead-of-time compilation alongside the JavaScript and declaration files. Verify a compiled consumer against the packed native binding.

- [#303](https://github.com/stella/stdnum/pull/303) [`cd64506`](https://github.com/stella/stdnum/commit/cd6450646f15fa92c79ca25e72e3dc4dca30ce1a) Thanks [@jan-kubica](https://github.com/jan-kubica)! - The native binding loader attaches the platform package failure as the `cause` of the error it throws, and treats a loaded module as unknown until the binding contract check accepts it.

- [#302](https://github.com/stella/stdnum/pull/302) [`45e5f5c`](https://github.com/stella/stdnum/commit/45e5f5c1d5dd0127a8abf8ae40aea270229ef445) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Reject Norwegian birth numbers (fødselsnummer) whose birth date is in the future, as Danish CPR numbers already are.

- [#288](https://github.com/stella/stdnum/pull/288) [`2c50e85`](https://github.com/stella/stdnum/commit/2c50e85e2ef9264f5d66b1874e224d801381f9ce) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Refresh the Rust property-test runtime to Proptest 1.12, adopting synchronized panic-hook initialization and persisted-failure reporting fixes while preserving existing generators and regression seeds.

- [#287](https://github.com/stella/stdnum/pull/287) [`1d498dd`](https://github.com/stella/stdnum/commit/1d498ddfa0b1fe2762383a07b6fd138750217134) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Refresh the Python binding runtime to PyO3 0.30.1, adopting its default exclusion of implicit class extraction while preserving the Python 3.11 abi3 wheel floor.

- [#348](https://github.com/stella/stdnum/pull/348) [`6efe680`](https://github.com/stella/stdnum/commit/6efe6806eda44d9d679d136dc078a399ff21cfec) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Refresh N-API and Serde dependencies used to build the native bindings.

- [#317](https://github.com/stella/stdnum/pull/317) [`5a2aca4`](https://github.com/stella/stdnum/commit/5a2aca4752ab2d856a7a7bf1a088779a4cf485cd) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Raise the Rust crates' minimum supported Rust version to 1.100, use the standard `trim_prefix` and `trim_suffix` string helpers, and reject unused Cargo dependencies at build time.

- [#316](https://github.com/stella/stdnum/pull/316) [`b3f85ee`](https://github.com/stella/stdnum/commit/b3f85ee7401e51c74b5c9f119a58571342557f6f) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Build the native, WebAssembly and Python packages with Rust 1.100.0. The public validation API is unchanged.

- [#285](https://github.com/stella/stdnum/pull/285) [`d7557e2`](https://github.com/stella/stdnum/commit/d7557e268e77b39bba58e29c0c4d233f13ddfc95) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Refresh SHA-2, JSON fixtures and N-API generator/runtime patch dependencies without changing the public validation API.

## 2.3.2

### Patch Changes

- [#183](https://github.com/stella/stdnum/pull/183) [`0c1bb1e`](https://github.com/stella/stdnum/commit/0c1bb1e8692b10756c2100f62c2ab3f6d1bcde06) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Publish refreshed package builds after updating dependencies and Rust quality tooling.

- [#190](https://github.com/stella/stdnum/pull/190) [`a5a5cd8`](https://github.com/stella/stdnum/commit/a5a5cd82c5ed24222801028ce5d3a2260775b994) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Resolve the host platform's native binding through literal `require` specifiers in `index.cjs`, so bundlers (Bun `--compile`, esbuild) embed the addon as a sidecar instead of failing on first use inside a bundle.

## 2.3.1

### Patch Changes

- [#176](https://github.com/stella/stdnum/pull/176) [`5059ce8`](https://github.com/stella/stdnum/commit/5059ce8be84753b9d017902f71cdc49be8c83eb9) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Expose allocation-free Czech bank-code membership checks from the Rust core.

## 2.3.0

### Minor Changes

- [#174](https://github.com/stella/stdnum/pull/174) [`72c4772`](https://github.com/stella/stdnum/commit/72c4772160b37841d78589ffea95267a2632197d) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Add explicit, idempotent browser initialization without top-level await, plus a typed error for validator calls made before initialization.

## 2.2.1

### Patch Changes

- [#171](https://github.com/stella/stdnum/pull/171) [`c9a13a3`](https://github.com/stella/stdnum/commit/c9a13a35c07a01ef10d651e72bc850769a1c281c) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Make synchronous validator subpath imports browser-safe by selecting the WebAssembly runtime through conditional package imports.

## 2.2.0

### Minor Changes

- [#170](https://github.com/stella/stdnum/pull/170) [`76a6f1d`](https://github.com/stella/stdnum/commit/76a6f1d5ab05e0307ef9888c62e3912f8ce3d390) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Add Czech national bank account validation as `cz.bankaccount`.

### Patch Changes

- [#168](https://github.com/stella/stdnum/pull/168) [`676724f`](https://github.com/stella/stdnum/commit/676724f9481d64b5a942188ea00e8187a2cf4ede) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Say which package is missing when the native binding cannot load. The platform
  binaries are optional dependencies, so an installer that declines them leaves
  the package importable and dead, throwing only on first use. The previous error
  listed every supported target, including the one it was running on, which reads
  as a portability problem rather than a missing install.

## 2.1.6

### Patch Changes

- [#166](https://github.com/stella/stdnum/pull/166) [`85a5db6`](https://github.com/stella/stdnum/commit/85a5db644ad333ccb5dc41fa56dd5fdce380746c) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Correct BBAN shape validation for Hungary, Jordan, Nicaragua, and Poland.

## 2.1.5

### Patch Changes

- [#165](https://github.com/stella/stdnum/pull/165) [`39a3512`](https://github.com/stella/stdnum/commit/39a35121366b40f5bfbf3397f89ed999c21627d4) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Expose allocation-free canonical predicates for selected module-owned validators.

- [#162](https://github.com/stella/stdnum/pull/162) [`62ed270`](https://github.com/stella/stdnum/commit/62ed270832fbf5ba591687de21b75584a30807aa) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Reject IBAN-like values whose country code is not assigned by the IBAN registry.

## 2.1.4

## 2.1.3

### Patch Changes

- [#154](https://github.com/stella/stdnum/pull/154) [`1fdfb35`](https://github.com/stella/stdnum/commit/1fdfb358be319f8fa40e4d298c8088719a7cb1f9) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Use a browser-safe clock directly in the Rust core when validating date-sensitive identifiers in WebAssembly.

## 2.1.2

### Patch Changes

- [#140](https://github.com/stella/stdnum/pull/140) [`2e966c1`](https://github.com/stella/stdnum/commit/2e966c1f2c627179b3d49f49e04e8a87e1f6f3cb) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Replace the TypeScript runtime with a full Rust validator core, thin Node.js, WASM, and Python bindings, generated drop-in TypeScript entrypoints, and platform packages.

- [#144](https://github.com/stella/stdnum/pull/144) [`37908f5`](https://github.com/stella/stdnum/commit/37908f5bc59078e2993f049e961da45336caf727) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Add zero-allocation canonical validation paths, per-oracle performance gates, and batched Node.js and Python validation.
