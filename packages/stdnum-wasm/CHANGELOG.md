# @stll/stdnum-wasm

## 2.3.5

No changes in this release.

## 2.3.4

### Patch Changes

- [#358](https://github.com/stella/stdnum/pull/358) [`6eff35a`](https://github.com/stella/stdnum/commit/6eff35a7bc2aacc1b537dcd13268b8ef3af5cfd4) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Bundle the native binding contract into the WebAssembly package, so browser initialization resolves under isolated installs. The browser package no longer ships an `aot` source.

## 2.3.3

### Patch Changes

- [#238](https://github.com/stella/stdnum/pull/238) [`aa1c502`](https://github.com/stella/stdnum/commit/aa1c502d2e69d1ff875267b6fc94b132b91f11ef) Thanks [@jan-kubica](https://github.com/jan-kubica)! - License the npm and Python packages under Apache-2.0 and update the published license metadata.

- [#351](https://github.com/stella/stdnum/pull/351) [`7708d77`](https://github.com/stella/stdnum/commit/7708d77cec1fc5d9728351acad06f78ffa95cee9) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Expose typed sources for Bun ahead-of-time compilation alongside the JavaScript and declaration files. Verify a compiled consumer against the packed native binding.

## 2.3.2

## 2.3.1

## 2.3.0

## 2.2.1

## 2.2.0

## 2.1.6

## 2.1.5

## 2.1.4

### Patch Changes

- [#157](https://github.com/stella/stdnum/pull/157) [`2c41a7a`](https://github.com/stella/stdnum/commit/2c41a7a82c39635b12c4b5c2a79014339d771fbd) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Reduce WebAssembly size for selected validator sets and expose validation-only Rust dispatch.

## 2.1.3

### Patch Changes

- [#154](https://github.com/stella/stdnum/pull/154) [`1fdfb35`](https://github.com/stella/stdnum/commit/1fdfb358be319f8fa40e4d298c8088719a7cb1f9) Thanks [@jan-kubica](https://github.com/jan-kubica)! - Use a browser-safe clock directly in the Rust core when validating date-sensitive identifiers in WebAssembly.

## 2.1.2
