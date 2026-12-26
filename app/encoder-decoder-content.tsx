"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowLeftRight, Check, Copy, Eye, Trash2 } from "lucide-react"
import { decode, encode } from "./encoding"
import { EmojiSelector } from "@/components/emoji-selector"
import { ALPHABET_LIST, EMOJI_LIST } from "./emoji"
import { EYE_CARRIER, EYE_NUNET_CODE, EYE_NUNET_EMOJI, inspectEncoded } from "./eye-nunet-payload"

export function EyeNuNetWorkbench() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const paramMode = searchParams.get("mode")
  const mode = paramMode === "decode" ? "decode" : "encode"
  const isEncoding = mode === "encode"

  const [inputText, setInputText] = useState("")
  const [selectedEmoji, setSelectedEmoji] = useState(EYE_CARRIER)
  const [outputText, setOutputText] = useState("")
  const [errorText, setErrorText] = useState("")
  const [copied, setCopied] = useState(false)
  const [showInspector, setShowInspector] = useState(true)

  const updateMode = (newMode: "encode" | "decode") => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("mode", newMode)
    router.replace(`?${params.toString()}`, { scroll: false })
  }

  useEffect(() => {
    try {
      const output = isEncoding ? encode(selectedEmoji, inputText) : decode(inputText)
      setOutputText(output)
      setErrorText("")
    } catch {
      setOutputText("")
      setErrorText(`Could not ${isEncoding ? "encode" : "decode"} that input. Check that it contains valid UTF-8 text.`)
    }
  }, [isEncoding, selectedEmoji, inputText])

  const inspectionTarget = isEncoding ? outputText : inputText
  const inspection = useMemo(() => inspectEncoded(inspectionTarget), [inspectionTarget])
  const previewEntries = useMemo(() => inspection.entries.slice(0, 24), [inspection.entries])

  const handleModeChange = (nextMode: "encode" | "decode") => {
    if (nextMode === mode) return
    updateMode(nextMode)
    setInputText("")
    setCopied(false)
  }

  const handleSwap = () => {
    const nextMode = isEncoding ? "decode" : "encode"
    const carried = outputText
    updateMode(nextMode)
    setInputText(carried)
    setCopied(false)
  }

  const handleLoadEyePreset = () => {
    if (isEncoding) {
      setSelectedEmoji(EYE_CARRIER)
      setInputText(EYE_NUNET_CODE)
    } else {
      setInputText(EYE_NUNET_EMOJI)
    }
    setCopied(false)
  }

  const handleCopyOutput = async () => {
    if (!outputText) return
    try {
      await navigator.clipboard.writeText(outputText)
    } catch {
      const textarea = document.createElement("textarea")
      textarea.value = outputText
      textarea.style.position = "fixed"
      textarea.style.opacity = "0"
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      document.body.removeChild(textarea)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="surface-panel rounded-md p-5 sm:p-7">
      {/* Mode bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] pb-5">
        <div role="tablist" aria-label="Encoder or decoder mode" className="inline-flex rounded border border-[var(--rule-strong)] bg-[var(--bg)] p-1">
          <button
            type="button"
            role="tab"
            aria-selected={isEncoding}
            onClick={() => handleModeChange("encode")}
            className={`rounded-sm px-4 py-1.5 font-mono-code text-xs transition-colors ${
              isEncoding
                ? "bg-[var(--amber)] font-medium text-[#0c0d0f]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            Encode
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isEncoding}
            onClick={() => handleModeChange("decode")}
            className={`rounded-sm px-4 py-1.5 font-mono-code text-xs transition-colors ${
              !isEncoding
                ? "bg-[var(--amber)] font-medium text-[#0c0d0f]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            Decode
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleLoadEyePreset}
            className="inline-flex items-center gap-1.5 rounded border border-[var(--teal)]/50 bg-[var(--teal-soft)] px-3 py-1.5 font-mono-code text-xs text-[var(--teal)] transition-colors hover:bg-[var(--teal)] hover:text-[#0c0d0f]"
          >
            <Eye className="h-3.5 w-3.5" />
            {isEncoding ? "Load C++ loop" : "Load Eye NuNet 👀"}
          </button>
          <button
            type="button"
            onClick={handleSwap}
            title="Feed current output into the opposite mode"
            className="inline-flex items-center gap-1.5 rounded border border-[var(--rule-strong)] px-3 py-1.5 font-mono-code text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            Swap
          </button>
          <button
            type="button"
            onClick={() => setInputText("")}
            className="inline-flex items-center gap-1 rounded border border-[var(--rule)] px-2.5 py-1.5 font-mono-code text-xs text-[var(--ink-faint)] transition-colors hover:text-[var(--ink)]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      {/* Input / Output grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="workbench-input" className="font-mono-code text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              {isEncoding ? "Plain text or code to hide" : "Paste encoded emoji or text"}
            </label>
            <span className="font-mono-code text-[11px] text-[var(--ink-faint)]">
              {Array.from(inputText).length} chars
            </span>
          </div>
          <textarea
            id="workbench-input"
            placeholder={
              isEncoding
                ? "Type a message or paste a snippet of code..."
                : "Paste the Eye NuNet 👀 emoji (or any encoded string) here..."
            }
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={7}
            className="w-full resize-y rounded border border-[var(--rule-strong)] bg-[var(--bg)] p-3.5 font-mono-code text-xs leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--amber)] focus:outline-none focus:ring-1 focus:ring-[var(--amber)]"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="workbench-output" className="font-mono-code text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              {isEncoding ? "Encoded carrier output" : "Decoded UTF-8 payload"}
            </label>
            <button
              type="button"
              onClick={handleCopyOutput}
              disabled={!outputText}
              className="inline-flex items-center gap-1.5 rounded border border-[var(--rule-strong)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--ink)] transition-colors hover:border-[var(--amber)] hover:text-[var(--amber)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {copied ? <Check className="h-3 w-3 text-[var(--teal)]" /> : <Copy className="h-3 w-3" />}
              {copied ? "Copied" : "Copy output"}
            </button>
          </div>
          <textarea
            id="workbench-output"
            placeholder={
              isEncoding
                ? "Your emoji with invisible variation selectors appears here."
                : "The hidden message appears here once you paste an encoded emoji."
            }
            value={outputText}
            readOnly
            rows={7}
            className={`w-full resize-y rounded border border-[var(--rule-strong)] bg-[var(--bg)] p-3.5 text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--teal)] focus:outline-none ${
              isEncoding ? "text-2xl leading-relaxed" : "font-mono-code text-xs leading-relaxed"
            }`}
          />
        </div>
      </div>

      {errorText && (
        <p role="alert" className="mt-4 rounded border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
          {errorText}
        </p>
      )}

      {/* Carrier picker */}
      <div className="mt-6 grid gap-5 border-t border-[var(--rule)] pt-5 md:grid-cols-2">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--ink)]">Pick a carrier emoji</span>
            <span className="font-mono-code text-[11px] text-[var(--ink-faint)]">
              Selected: {selectedEmoji}
            </span>
          </div>
          <EmojiSelector
            onEmojiSelect={setSelectedEmoji}
            selectedEmoji={selectedEmoji}
            emojiList={EMOJI_LIST}
            disabled={!isEncoding}
          />
        </div>

        <div>
          <span className="text-xs font-medium text-[var(--ink)]">Or pick a plain letter</span>
          <EmojiSelector
            onEmojiSelect={setSelectedEmoji}
            selectedEmoji={selectedEmoji}
            emojiList={ALPHABET_LIST}
            disabled={!isEncoding}
            mono
          />
        </div>
      </div>

      {/* Live byte & code-point inspector */}
      <div className="mt-6 border-t border-[var(--rule)] pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-code text-xs">
            <span className="text-[var(--ink-muted)]">
              Code points: <strong className="text-[var(--ink)]">{inspection.totalCodePoints}</strong>
            </span>
            <span className="text-[var(--ink-muted)]">
              Hidden bytes: <strong className="text-[var(--amber)]">{inspection.hiddenByteCount}</strong>
            </span>
            <span className="text-[var(--ink-muted)]">
              BMP VS (0x00..0x0F): <strong className="text-[var(--teal)]">{inspection.bmpSelectorCount}</strong>
            </span>
            <span className="text-[var(--ink-muted)]">
              Supplement VS (0x10..0xFF): <strong className="text-[var(--teal)]">{inspection.supplementSelectorCount}</strong>
            </span>
          </div>

          <button
            type="button"
            aria-expanded={showInspector}
            onClick={() => setShowInspector((prev) => !prev)}
            className="font-mono-code text-xs text-[var(--amber)] hover:underline"
          >
            {showInspector ? "Hide byte strip" : "Show byte strip"}
          </button>
        </div>

        {showInspector && (
          <div className="mt-3 rounded border border-[var(--rule)] bg-[var(--bg)] p-3">
            {previewEntries.length === 0 ? (
              <p className="font-mono-code text-xs text-[var(--ink-faint)]">
                Enter text or load the Eye NuNet preset to inspect its Unicode code points.
              </p>
            ) : (
              <>
                <div className="flex flex-wrap gap-1.5">
                  {previewEntries.map((entry) => (
                    <div
                      key={entry.index}
                      className={`rounded border px-2 py-1 font-mono-code text-[10px] leading-tight ${
                        entry.plane === "carrier"
                          ? "border-[var(--amber)]/50 bg-[var(--amber-soft)] text-[var(--amber)]"
                          : entry.plane === "bmp-vs"
                            ? "border-[var(--teal)]/50 bg-[var(--teal-soft)] text-[var(--teal)]"
                            : entry.plane === "supplement-vs"
                              ? "border-[var(--rule-strong)] bg-[var(--surface)] text-[var(--ink)]"
                              : "border-[var(--rule)] text-[var(--ink-faint)]"
                      }`}
                    >
                      <span className="block">{entry.codePointHex}</span>
                      <span className="block text-[9px] opacity-80">
                        {entry.byteHex ? `${entry.byteHex} '${entry.charLabel}'` : entry.plane}
                      </span>
                    </div>
                  ))}
                </div>
                {inspection.entries.length > 24 && (
                  <p className="mt-2 font-mono-code text-[11px] text-[var(--ink-faint)]">
                    Showing first 24 of {inspection.entries.length} code points.
                  </p>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
