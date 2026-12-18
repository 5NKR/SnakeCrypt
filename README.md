# SnakeCrypt

[![npm downloads](https://img.shields.io/npm/dt/@5nkr/snakecrypt?style=for-the-badge&color=8b0080&labelColor=000)](https://npmjs.com/@5nkr/snakecrypt)
[![license](https://img.shields.io/github/license/5NKR/SnakeCrypt?style=for-the-badge&color=8b0080&labelColor=000)](https://github.com/5NKR/SnakeCrypt/blob/master/LICENSE)
[![last commit](https://img.shields.io/github/last-commit/5NKR/SnakeCrypt?style=for-the-badge&color=8b0080&labelColor=000)](https://github.com/5NKR/SnakeCrypt/commits)
[![open issues](https://img.shields.io/github/issues/5NKR/SnakeCrypt?style=for-the-badge&color=8b0080&labelColor=000)](https://github.com/5NKR/SnakeCrypt/issues)

Custom radix based codec for `ES6` webapp modules

- <a href="https://5nkr.github.io/SnakeCrypt">SnakeCrypt JSDoc ↗</a>
- <a href="https://github.com/5NKR/SnakeCrypt">SnakeCrypt On GitHub ↗</a>
- <a href="https://www.npmjs.com/package/@5nkr/snakecrypt">SnakeCrypt On NPM ↗</a>

## Installation

Installing w npm:

```bash
npm i @5nkr/snakecrypt
```

Or as a dev dependency:

```bash
npm i -D @5nkr/snakecrypt
```

## Usage

### `SC2023`/`V1` usage

`V1` uses an older, custom hardcoded charset without byte-ordering

```js
const value /*string*/ = 'xyz';

const codec /*V1.SnakeCryptCodec*/ = V1.SnakeCryptCodec.getInstance();
const encoded /*string*/ = codec.encode(value);
const decoded /*string*/ = codec.decode(encoded);

console.log(encoded); // '02560//2560256//2562560'
console.log(decoded); // 'xyz'
```

### `SC2026`/`V2` usage

`V2` uses the standard UTF-8 charset with little endian byte-ordering

```js
const codec /*V2.Codec*/ = V2.Codec.getInstance();

const encodedData /*V2.EncodedDataValue*/ = codec.encode(value);
const input /*string*/ = encodedData.input();
const output /*string*/ = encodedData.output();
const base64 /*string*/ = encodedData.base64();
const decoded /*string*/ = encodedData.decoded();
const chunks /*string[]*/ = encodedData.chunks();
const dataUrl /*string*/ = encodedData.dataUrl('text/plain');

const decodedData /*string*/ = codec.decode(encodedData);

console.log(output); // '409604096//409640960//409640964096'
console.log(decodedData);  // 'xyz'
```

`V2` also features a new `SnakeCrypt()` interface for direct encoding

```js
const encodedData /*SC.EncodedDataValue*/ = SnakeCrypt(value);
const input /*string*/ = encodedData.input();
const output /*string*/ = encodedData.output();
const base64 /*string*/ = encodedData.base64();
const decoded /*string*/ = encodedData.decoded();
const chunks /*string[]*/ = encodedData.chunks();
const dataUrl /*string*/ = encodedData.dataUrl('text/plain');

console.log(input);   // 'xyz'
console.log(output);  // '409604096//409640960//409640964096'
console.log(base64);  // 'NDA5NjA0MDk2Ly80MDk2NDA5NjAvLzQwOTY0MDk2NDA5Ng=='
console.log(decoded); // 'xyz'
console.log(chunks);  // [ '409604096', '409640960', '409640964096' ]
console.log(dataUrl); // 'data:text/plain;base64,NDA5NjA0MDk2Ly80MDk2NDA5NjAvLzQwOTY0MDk2NDA5Ng=='
```

## Uninstallation

Uninstalling w npm:
```sh
npm rm @5nkr/snakecrypt
```

## Building

Cloning the repo:
```sh
git clone https://github.com/5NKR/SnakeCrypt.git snakecrypt 
cd snakecrypt 
npm i
```

Building w npm:
```sh
npm run draft
```

The built tarball is written to `dist/5nkr-snakecrypt-<VERSION>.tgz`