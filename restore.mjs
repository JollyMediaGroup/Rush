// Git stores the precompressed Shipping module. Pages serves the original bytes.
import {brotliDecompressSync} from 'node:zlib';
import {readFileSync, writeFileSync, unlinkSync} from 'node:fs';
import {createHash} from 'node:crypto';

const manifest = JSON.parse(readFileSync('site/wasm-cache.json', 'utf8'));
const path = 'UETests/Binaries/Wasm/UETests-Wasm-Shipping.wasm';
const entry = manifest.find(file => file.url === path);
const compressed = 'site/' + path + '.br';
const bytes = brotliDecompressSync(readFileSync(compressed), {maxOutputLength: 512 * 1024 * 1024});
if (bytes.length !== entry.size || createHash('sha1').update(bytes).digest('hex') !== entry.sha1) {
  throw Error('WebAssembly differs from the shipping manifest');
}
writeFileSync('site/' + path, bytes, {flag: 'wx'});
unlinkSync(compressed);
console.log('Verified WebAssembly', bytes.length, 'bytes');
