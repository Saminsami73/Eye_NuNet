"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { EYE_NUNET_EMOJI } from "@/app/eye-nunet-payload"

interface CopyEyeButtonProps {
  label?: string
  compact?: boolean
}

export function CopyEyeButton({ label = "Copy 👀 with hidden code", compact = false }: CopyEyeButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EYE_NUNET_EMOJI)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      const textarea = document.createElement("textarea")
      textarea.value = EYE_NUNET_EMOJI
      textarea.style.position = "fixed"
      textarea.style.opacity = "0"
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      document.body.removeChild(textarea)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={
        compact
          ? "inline-flex items-center gap-1.5 rounded border border-[var(--amber)]/50 bg-[var(--amber-soft)] px-2.5 py-1 font-mono-code text-xs text-[var(--amber)] transition-colors hover:bg-[var(--amber)] hover:text-[var(--bg)]"
          : "inline-flex items-center gap-2 rounded bg-[var(--amber)] px-4 py-2.5 text-sm font-medium text-[#0c0d0f] transition-opacity hover:opacity-90"
      }
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      <span>{copied ? "Copied 358 code points" : label}</span>
    </button>
  )
}
