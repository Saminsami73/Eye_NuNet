import { expect, test, describe } from "vitest"
import { encode, decode } from "./encoding"
import { EMOJI_LIST } from "./emoji"
import { EYE_CARRIER, EYE_NUNET_CODE, EYE_NUNET_EMOJI, inspectEncoded, runNeuronSimulation } from "./eye-nunet-payload"

describe("emoji encoder/decoder", () => {
  test("should correctly encode and decode strings across all carriers", () => {
    const testStrings = [
      "Hello, World!",
      "Testing 123",
      "Special chars: !@#$%^&*()",
      "Unicode: 你好，世界",
      "",
      " ",
    ]

    for (const emoji of EMOJI_LIST) {
      for (const str of testStrings) {
        const encoded = encode(emoji, str)
        const decoded = decode(encoded)
        expect(decoded).toBe(str)
      }
    }
  })

  test("round-trips the Eye NuNet C++ payload inside the eye emoji", () => {
    const decoded = decode(EYE_NUNET_EMOJI)
    const inspection = inspectEncoded(EYE_NUNET_EMOJI)

    expect(Array.from(EYE_NUNET_EMOJI)[0]).toBe(EYE_CARRIER)
    expect(decoded).toBe(EYE_NUNET_CODE)
    expect(inspection.totalCodePoints).toBe(358)
    expect(inspection.hiddenByteCount).toBe(357)
    expect(inspection.bmpSelectorCount + inspection.supplementSelectorCount).toBe(357)
  })

  test("reduces mean squared error over 50 neuron training epochs", () => {
    const snapshots = runNeuronSimulation(50)
    expect(snapshots).toHaveLength(51)
    expect(snapshots[50].loss).toBeLessThan(snapshots[0].loss)
  })
})
