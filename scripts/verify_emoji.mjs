// Verifies that the Eye NuNet emoji encodes and decodes losslessly.
// Run: node scripts/verify_emoji.mjs

import assert from "node:assert/strict"

const VS_START = 0xfe00
const VS_END = 0xfe0f
const VS_SUPP_START = 0xe0100
const VS_SUPP_END = 0xe01ef

const CARRIER = "👀"
const PAYLOAD = `int main(int argc, const char * argv[]) {    
    for (unsigned i = 0; i != 50; ++i) {        
        vector<float> d = sigmoid(dot(X, W, 4, 4, 1 ) );
        vector<float> d_1 = y - d;       
        vector<float> d_2 = d_1 * sigmoid_d(d);       
        vector<float> W_sam = dot(transpose( &X[0], 4, 4 ), d_2, 4, 4, 1);      
        W = W + W_sam; };
}`

function toVariationSelector(byte) {
  if (byte >= 0 && byte < 16) return String.fromCodePoint(VS_START + byte)
  if (byte >= 16 && byte < 256) return String.fromCodePoint(VS_SUPP_START + byte - 16)
  throw new RangeError(`Byte out of range: ${byte}`)
}

function fromVariationSelector(codePoint) {
  if (codePoint >= VS_START && codePoint <= VS_END) return codePoint - VS_START
  if (codePoint >= VS_SUPP_START && codePoint <= VS_SUPP_END) return codePoint - VS_SUPP_START + 16
  return null
}

function encode(emoji, text) {
  const bytes = new TextEncoder().encode(text)
  let out = emoji
  for (const byte of bytes) out += toVariationSelector(byte)
  return out
}

function decode(text) {
  const bytes = []
  for (const ch of Array.from(text)) {
    const byte = fromVariationSelector(ch.codePointAt(0))
    if (byte === null && bytes.length > 0) break
    if (byte === null) continue
    bytes.push(byte)
  }
  return new TextDecoder().decode(new Uint8Array(bytes))
}

const encoded = encode(CARRIER, PAYLOAD)
const decoded = decode(encoded)
const codePoints = Array.from(encoded)

assert.equal(codePoints[0], CARRIER)
assert.equal(decoded, PAYLOAD)
assert.equal(codePoints.length, 1 + new TextEncoder().encode(PAYLOAD).length)

console.log(`Carrier: ${codePoints[0]} (U+${codePoints[0].codePointAt(0).toString(16).toUpperCase()})`)
console.log(`Total code points: ${codePoints.length}`)
console.log(`Hidden UTF-8 bytes: ${codePoints.length - 1}`)
console.log("Round-trip verification: PASS")
