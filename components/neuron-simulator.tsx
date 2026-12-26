"use client"

import { useEffect, useMemo, useState } from "react"
import { Pause, Play, RotateCcw } from "lucide-react"
import { DEMO_X, DEMO_Y, runNeuronSimulation } from "@/app/eye-nunet-payload"

export function NeuronSimulator() {
  const snapshots = useMemo(() => runNeuronSimulation(50), [])
  const [epoch, setEpoch] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setEpoch((prev) => {
        if (prev >= 50) {
          setPlaying(false)
          return 50
        }
        return prev + 1
      })
    }, 110)

    return () => window.clearInterval(timer)
  }, [playing])

  const current = snapshots[epoch]
  const maxLoss = Math.max(...snapshots.map((s) => s.loss), 0.01)

  const chartWidth = 360
  const chartHeight = 120
  const padX = 10
  const padY = 12

  const polylinePoints = snapshots
    .map((s, idx) => {
      const x = padX + (idx / 50) * (chartWidth - padX * 2)
      const y = chartHeight - padY - (s.loss / maxLoss) * (chartHeight - padY * 2)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(" ")

  const markerX = padX + (epoch / 50) * (chartWidth - padX * 2)
  const markerY = chartHeight - padY - (current.loss / maxLoss) * (chartHeight - padY * 2)

  return (
    <div className="surface-panel rounded-md p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rule)] pb-4">
        <div>
          <h3 className="text-lg font-medium text-[var(--ink)]">
            Run the 50-epoch loop in your browser
          </h3>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            The snippet inside the eye leaves out <code className="font-mono-code text-[var(--ink)]">X</code>,{" "}
            <code className="font-mono-code text-[var(--ink)]">W</code>, and{" "}
            <code className="font-mono-code text-[var(--ink)]">y</code>. This demo plugs in a sample 4x4 matrix so you can watch the exact update rule converge.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (epoch >= 50) setEpoch(0)
              setPlaying((p) => !p)
            }}
            className="inline-flex items-center gap-1.5 rounded border border-[var(--amber)] bg-[var(--amber-soft)] px-3 py-1.5 font-mono-code text-xs text-[var(--amber)] transition-colors hover:bg-[var(--amber)] hover:text-[var(--bg)]"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? "Pause" : epoch >= 50 ? "Replay" : "Run 50 epochs"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false)
              setEpoch(0)
            }}
            aria-label="Reset simulation"
            className="inline-flex items-center gap-1 rounded border border-[var(--rule-strong)] px-2.5 py-1.5 font-mono-code text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Epoch scrubber */}
      <div className="mt-5 flex items-center gap-4">
        <label htmlFor="epoch-slider" className="w-24 font-mono-code text-xs text-[var(--ink-muted)]">
          Epoch {String(epoch).padStart(2, "0")} / 50
        </label>
        <input
          id="epoch-slider"
          type="range"
          min={0}
          max={50}
          value={epoch}
          onChange={(e) => {
            setPlaying(false)
            setEpoch(Number(e.target.value))
          }}
          className="h-1.5 flex-1 cursor-pointer appearance-none rounded bg-[var(--rule-strong)] accent-[#d89b44]"
        />
        <span className="w-28 text-right font-mono-code text-xs text-[var(--teal)]">
          MSE {current.loss.toFixed(4)}
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Loss curve */}
        <div className="rounded border border-[var(--rule)] bg-[var(--bg)] p-4">
          <div className="mb-2 flex items-center justify-between font-mono-code text-[11px] text-[var(--ink-muted)]">
            <span>Mean squared error over 50 iterations</span>
            <span className="text-[var(--amber)]">{current.loss.toFixed(4)}</span>
          </div>
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="h-32 w-full"
            role="img"
            aria-label={`Mean squared error curve reaching ${current.loss.toFixed(4)} at epoch ${epoch}`}
          >
            <line
              x1={padX}
              y1={chartHeight - padY}
              x2={chartWidth - padX}
              y2={chartHeight - padY}
              stroke="rgba(235,232,224,0.14)"
              strokeWidth="1"
            />
            <polyline
              fill="none"
              stroke="#6fa89b"
              strokeWidth="2"
              strokeLinejoin="round"
              points={polylinePoints}
            />
            <circle cx={markerX} cy={markerY} r="4.5" fill="#d89b44" />
          </svg>
          <div className="mt-2 grid grid-cols-4 gap-2 border-t border-[var(--rule)] pt-3 font-mono-code text-[11px]">
            {current.weights.map((w, idx) => (
              <div key={idx} className="text-center">
                <span className="block text-[10px] text-[var(--ink-faint)]">W[{idx}]</span>
                <span className="text-[var(--ink)]">{w >= 0 ? `+${w.toFixed(2)}` : w.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sample predictions */}
        <div className="rounded border border-[var(--rule)] bg-[var(--bg)] p-4">
          <div className="mb-3 flex items-center justify-between font-mono-code text-[11px] text-[var(--ink-muted)]">
            <span>Sample input row</span>
            <span>Prediction vs target</span>
          </div>
          <div className="space-y-3">
            {DEMO_X.map((row, idx) => {
              const pred = current.predictions[idx]
              const target = DEMO_Y[idx]
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between font-mono-code text-[11px]">
                    <span className="text-[var(--ink-muted)]">
                      [{row.join(", ")}]
                    </span>
                    <span>
                      <span className="text-[var(--amber)]">{pred.toFixed(3)}</span>
                      <span className="text-[var(--ink-faint)]"> / target {target}</span>
                    </span>
                  </div>
                  <div className="relative h-2 overflow-hidden rounded bg-[var(--surface-raised)]">
                    <div
                      className="h-full bg-[var(--teal)] transition-[width] duration-150"
                      style={{ width: `${Math.round(pred * 100)}%` }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-0 h-full w-[2px] bg-[var(--ink)]"
                      style={{ left: target === 1 ? "calc(100% - 2px)" : "0px" }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
