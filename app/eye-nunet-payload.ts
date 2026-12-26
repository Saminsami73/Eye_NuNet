import { encode, fromVariationSelector } from "./encoding"

export const EYE_CARRIER = "👀"

export const EYE_NUNET_CODE = `int main(int argc, const char * argv[]) {    
    for (unsigned i = 0; i != 50; ++i) {        
        vector<float> d = sigmoid(dot(X, W, 4, 4, 1 ) );
        vector<float> d_1 = y - d;       
        vector<float> d_2 = d_1 * sigmoid_d(d);       
        vector<float> W_sam = dot(transpose( &X[0], 4, 4 ), d_2, 4, 4, 1);      
        W = W + W_sam; };
}`

export const EYE_NUNET_EMOJI = encode(EYE_CARRIER, EYE_NUNET_CODE)

export interface CodePointEntry {
  index: number
  codePointHex: string
  byte: number | null
  byteHex: string | null
  plane: "carrier" | "bmp-vs" | "supplement-vs" | "other"
  charLabel: string
}

export function inspectEncoded(text: string): {
  totalCodePoints: number
  carrierCount: number
  bmpSelectorCount: number
  supplementSelectorCount: number
  hiddenByteCount: number
  entries: CodePointEntry[]
} {
  const chars = Array.from(text)
  let bmpSelectorCount = 0
  let supplementSelectorCount = 0
  let hiddenByteCount = 0
  let carrierCount = 0

  const entries: CodePointEntry[] = chars.map((char, index) => {
    const cp = char.codePointAt(0) ?? 0
    const codePointHex = `U+${cp.toString(16).toUpperCase().padStart(4, "0")}`
    const byte = fromVariationSelector(cp)

    if (byte !== null) {
      hiddenByteCount += 1
      const isBmp = cp >= 0xfe00 && cp <= 0xfe0f
      if (isBmp) {
        bmpSelectorCount += 1
      } else {
        supplementSelectorCount += 1
      }

      const printable =
        byte === 10
          ? "\\n"
          : byte === 9
            ? "\\t"
            : byte >= 32 && byte <= 126
              ? String.fromCharCode(byte)
              : "."

      return {
        index,
        codePointHex,
        byte,
        byteHex: `0x${byte.toString(16).toUpperCase().padStart(2, "0")}`,
        plane: isBmp ? "bmp-vs" : "supplement-vs",
        charLabel: printable,
      }
    }

    if (index === 0) {
      carrierCount += 1
      return {
        index,
        codePointHex,
        byte: null,
        byteHex: null,
        plane: "carrier",
        charLabel: char,
      }
    }

    return {
      index,
      codePointHex,
      byte: null,
      byteHex: null,
      plane: "other",
      charLabel: char,
    }
  })

  return {
    totalCodePoints: chars.length,
    carrierCount,
    bmpSelectorCount,
    supplementSelectorCount,
    hiddenByteCount,
    entries,
  }
}

export interface TrainingSnapshot {
  epoch: number
  predictions: number[]
  loss: number
  weights: number[]
}

// 4x4 input matrix and target vector for the single-neuron demo
export const DEMO_X = [
  [0, 0, 1, 1],
  [1, 1, 1, 1],
  [1, 0, 1, 1],
  [0, 1, 1, 0],
]

export const DEMO_Y = [0, 1, 1, 0]

export const INITIAL_WEIGHTS = [0.2, -0.3, 0.1, -0.15]

function sigmoidValue(x: number): number {
  return 1 / (1 + Math.exp(-x))
}

function sigmoidDerivativeFromOutput(s: number): number {
  return s * (1 - s)
}

export function runNeuronSimulation(epochs = 50): TrainingSnapshot[] {
  const weights = [...INITIAL_WEIGHTS]
  const snapshots: TrainingSnapshot[] = []

  for (let epoch = 0; epoch <= epochs; epoch += 1) {
    const predictions = DEMO_X.map((row) => {
      const z = row.reduce((sum, xVal, j) => sum + xVal * weights[j], 0)
      return sigmoidValue(z)
    })

    const errors = DEMO_Y.map((target, i) => target - predictions[i])
    const loss =
      errors.reduce((sum, err) => sum + err * err, 0) / errors.length

    snapshots.push({
      epoch,
      predictions,
      loss,
      weights: [...weights],
    })

    if (epoch === epochs) break

    const delta = errors.map(
      (err, i) => err * sigmoidDerivativeFromOutput(predictions[i]),
    )

    for (let j = 0; j < weights.length; j += 1) {
      let grad = 0
      for (let i = 0; i < DEMO_X.length; i += 1) {
        grad += DEMO_X[i][j] * delta[i]
      }
      weights[j] += grad
    }
  }

  return snapshots
}
