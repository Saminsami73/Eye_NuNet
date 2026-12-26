"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { EYE_CARRIER, EYE_NUNET_CODE, EYE_NUNET_EMOJI, inspectEncoded } from "@/app/eye-nunet-payload"

function clamp(v: number, min: number, max: number): number {
  return Math.min(Math.max(v, min), max)
}

function segment(progress: number, start: number, end: number): number {
  return clamp((progress - start) / (end - start), 0, 1)
}

const ANNOTATED_LINES = [
  {
    code: "for (unsigned i = 0; i != 50; ++i) {",
    label: "Loop",
    note: "Runs 50 full-batch weight updates.",
  },
  {
    code: "  vector<float> d = sigmoid(dot(X, W, 4, 4, 1 ) );",
    label: "Forward",
    note: "Multiplies inputs X (4x4) by weights W and squashes into (0, 1).",
  },
  {
    code: "  vector<float> d_1 = y - d;",
    label: "Error",
    note: "Finds the gap between target vector y and prediction d.",
  },
  {
    code: "  vector<float> d_2 = d_1 * sigmoid_d(d);",
    label: "Delta",
    note: "Scales the error by the sigmoid slope at d.",
  },
  {
    code: "  vector<float> W_sam = dot(transpose( &X[0], 4, 4 ), d_2, 4, 4, 1);",
    label: "Gradient",
    note: "Projects delta back through transposed inputs X.",
  },
  {
    code: "  W = W + W_sam; };",
    label: "Update",
    note: "Adds the adjustment directly to the weights.",
  },
]

export function SpecimenScroll() {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = useState(0)
  const [useStatic, setUseStatic] = useState(true)

  const inspection = useMemo(() => inspectEncoded(EYE_NUNET_EMOJI), [])
  const ringEntries = useMemo(() => inspection.entries.slice(1, 25), [inspection.entries])

  useEffect(() => {
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    const mqDesktop = window.matchMedia("(min-width: 900px)")

    const updateMode = () => {
      setUseStatic(mqReduce.matches || !mqDesktop.matches)
    }

    updateMode()
    mqReduce.addEventListener("change", updateMode)
    mqDesktop.addEventListener("change", updateMode)

    return () => {
      mqReduce.removeEventListener("change", updateMode)
      mqDesktop.removeEventListener("change", updateMode)
    }
  }, [])

  useEffect(() => {
    if (useStatic) {
      setProgress(0.75)
      return
    }

    let rafId = 0

    const measure = () => {
      const el = trackRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const totalTravel = Math.max(rect.height - window.innerHeight, 1)
      const p = clamp(-rect.top / totalTravel, 0, 1)
      setProgress(p)
    }

    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        measure()
      })
    }

    measure()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [useStatic])

  const expandT = useStatic ? 1 : segment(progress, 0.14, 0.56)
  const codeT = useStatic ? 1 : segment(progress, 0.44, 0.72)
  const eyeScale = useStatic ? 1 : 1 - expandT * 0.22
  const stageLabel =
    progress < 0.2
      ? "01 / Carrier"
      : progress < 0.55
        ? "02 / Unpacking selectors"
        : progress < 0.86
          ? "03 / Decoded C++ loop"
          : "04 / Ready for workbench"

  return (
    <section
      id="dissection"
      aria-label="How the Eye NuNet emoji unpacks into C++ code"
      className="relative border-y border-[var(--rule)] bg-[var(--surface)]"
    >
      <div
        ref={trackRef}
        className={useStatic ? "relative py-16 md:py-24" : "relative h-[260vh]"}
      >
        <div
          className={
            useStatic
              ? "mx-auto max-w-6xl px-6"
              : "sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden px-6 py-8 md:px-10"
          }
        >
          {/* Top hairline meta bar */}
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-[var(--rule)] pb-4 text-xs font-mono-code text-[var(--ink-muted)]">
            <span>SPECIMEN DISSECTION</span>
            <span className="text-[var(--amber)]">{useStatic ? "STATIC VIEW" : stageLabel}</span>
            <span>
              {inspection.totalCodePoints} CODE POINTS / {inspection.hiddenByteCount} BYTES
            </span>
          </div>

          {/* Core interactive plate */}
          <div className="mx-auto my-auto grid w-full max-w-6xl items-center gap-10 py-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            {/* Left: Optical eye specimen and expanding variation selector ring */}
            <div className="relative flex min-h-[290px] flex-col items-center justify-center sm:min-h-[360px]">
              {/* Concentric optical reticle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[260px] w-[260px] rounded-full border border-[var(--rule-strong)] sm:h-[320px] sm:w-[320px]"
                style={{
                  transform: `scale(${0.86 + expandT * 0.14})`,
                  opacity: 0.45 + expandT * 0.45,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[180px] w-[180px] rounded-full border border-dashed border-[var(--amber)]/40 sm:h-[220px] sm:w-[220px]"
                style={{
                  transform: `rotate(${expandT * 36}deg) scale(${0.9 + expandT * 0.12})`,
                }}
              />

              {/* Radial ring of actual first 24 variation selector bytes */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {ringEntries.map((entry, idx) => {
                  const angle = (idx / ringEntries.length) * Math.PI * 2 - Math.PI / 2
                  const radius = 78 + expandT * 68
                  const x = Math.cos(angle) * radius
                  const y = Math.sin(angle) * radius
                  const opacity = useStatic ? 0.85 : clamp(expandT * 1.4 - idx * 0.015, 0.08, 0.92)
                  return (
                    <span
                      key={entry.index}
                      className="absolute rounded border border-[var(--rule)] bg-[var(--bg)] px-1.5 py-0.5 font-mono-code text-[10px] leading-none text-[var(--teal)]"
                      style={{
                        transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`,
                        opacity,
                      }}
                    >
                      {entry.byteHex}
                    </span>
                  )
                })}
              </div>

              {/* Base visible carrier emoji */}
              <div
                className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-[var(--bg)] shadow-2xl sm:h-32 sm:w-32"
                style={{ transform: `scale(${eyeScale})` }}
              >
                <span className="text-6xl leading-none sm:text-7xl" role="img" aria-label="Eye emoji carrier">
                  {EYE_CARRIER}
                </span>
              </div>

              <div className="relative z-10 mt-6 rounded-sm border border-[var(--rule)] bg-[var(--bg)]/90 px-3 py-1.5 text-center font-mono-code text-[11px] text-[var(--ink-muted)]">
                U+1F440 + {inspection.bmpSelectorCount} BMP VS + {inspection.supplementSelectorCount} Supplement VS
              </div>
            </div>

            {/* Right: Decoded C++ loop */}
            <div
              className="surface-raised rounded-md p-5 sm:p-6"
              style={{
                opacity: useStatic ? 1 : 0.25 + codeT * 0.75,
                transform: useStatic ? "none" : `translateY(${(1 - codeT) * 20}px)`,
              }}
            >
              <div className="mb-4 flex items-center justify-between border-b border-[var(--rule)] pb-3">
                <div>
                  <h2 className="text-lg font-medium text-[var(--ink)]">
                    What lives inside the eye
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                    Decoded directly from the pasted variation selectors (357 UTF-8 bytes)
                  </p>
                </div>
                <span className="rounded border border-[var(--amber)]/40 bg-[var(--amber-soft)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--amber)]">
                  C++
                </span>
              </div>

              <ol className="space-y-2.5">
                {ANNOTATED_LINES.map((item, idx) => (
                  <li
                    key={item.label}
                    className="rounded border border-[var(--rule)] bg-[var(--bg)] px-3 py-2"
                    style={{
                      opacity: useStatic ? 1 : 0.35 + segment(progress, 0.38 + idx * 0.04, 0.62 + idx * 0.03) * 0.65,
                    }}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <code className="font-mono-code text-[11px] text-[var(--ink)] sm:text-xs">
                        {item.code}
                      </code>
                      <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--amber)]">
                        {item.label}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">{item.note}</p>
                  </li>
                ))}
              </ol>

              {/* Accessible raw code block so copy-paste and no-JS readers get exact payload */}
              <details className="mt-4">
                <summary className="cursor-pointer font-mono-code text-xs text-[var(--teal)] hover:underline">
                  View raw decoded snippet (exact whitespace)
                </summary>
                <pre className="mt-2 overflow-x-auto rounded border border-[var(--rule)] bg-[var(--bg)] p-3 font-mono-code text-[11px] leading-relaxed text-[var(--ink)]">
                  <code>{EYE_NUNET_CODE}</code>
                </pre>
              </details>
            </div>
          </div>

          {/* Bottom scroll progress bar */}
          <div className="mx-auto flex w-full max-w-6xl items-center gap-4 pt-2">
            <span className="font-mono-code text-[11px] text-[var(--ink-faint)]">
              {useStatic ? "Full specimen shown" : "Scroll to unpack"}
            </span>
            <div className="h-[2px] flex-1 bg-[var(--rule)]">
              <div
                className="h-full bg-[var(--amber)] transition-[width] duration-75"
                style={{ width: `${useStatic ? 100 : Math.round(progress * 100)}%` }}
              />
            </div>
            <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
              {useStatic ? "100%" : `${Math.round(progress * 100)}%`}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
