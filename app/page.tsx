import { Suspense } from "react"
import { ArrowDown, Github } from "lucide-react"
import { EyeNuNetWorkbench } from "./encoder-decoder-content"
import { SpecimenScroll } from "@/components/specimen-scroll"
import { NeuronSimulator } from "@/components/neuron-simulator"
import { CopyEyeButton } from "@/components/copy-eye-button"
import { EYE_CARRIER } from "./eye-nunet-payload"

export default function EyeNuNetPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      {/* Top navigation */}
      <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-2 font-mono-code text-xs tracking-wide text-[var(--ink)]">
            <span aria-hidden="true">{EYE_CARRIER}</span>
            <span>EYE NUNET</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 text-xs text-[var(--ink-muted)] sm:flex">
            <a href="#dissection" className="transition-colors hover:text-[var(--ink)]">Dissection</a>
            <a href="#workbench" className="transition-colors hover:text-[var(--ink)]">Encoder / Decoder</a>
            <a href="#simulator" className="transition-colors hover:text-[var(--ink)]">50-Epoch Sim</a>
            <a href="#how-it-works" className="transition-colors hover:text-[var(--ink)]">Encoding Spec</a>
          </nav>

          <a
            href="https://github.com/Saminsami73/Eye_NuNet"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded border border-[var(--rule-strong)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--ink)] transition-colors hover:border-[var(--amber)] hover:text-[var(--amber)]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="optical-grid relative overflow-hidden">
          <div className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pb-28 sm:pt-24">
            <div className="max-w-3xl">
              <p className="font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--amber)]">
                Experimental computing · Dhaka, Bangladesh
              </p>
              <h1 className="font-display mt-4 text-5xl leading-[1.02] tracking-tight text-[var(--ink)] sm:text-7xl">
                Eye NuNet
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ink-muted)] sm:text-xl">
                The smallest ancestor of a neural network inside an emoji. On screen, it looks like one plain {EYE_CARRIER} glyph. Under the surface, 357 invisible Unicode variation selectors carry a C++ single-neuron training loop.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <CopyEyeButton />
                <a
                  href="#workbench"
                  className="inline-flex items-center gap-2 rounded border border-[var(--rule-strong)] px-4 py-2.5 text-sm text-[var(--ink)] transition-colors hover:border-[var(--amber)] hover:text-[var(--amber)]"
                >
                  <span>Open encoder / decoder</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Compact technical spec strip */}
            <dl className="mt-14 grid grid-cols-2 gap-4 border-t border-[var(--rule)] pt-8 sm:grid-cols-4">
              <div>
                <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-faint)]">Carrier glyph</dt>
                <dd className="mt-1 font-mono-code text-sm text-[var(--ink)]">{EYE_CARRIER} (U+1F440)</dd>
              </div>
              <div>
                <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-faint)]">Total code points</dt>
                <dd className="mt-1 font-mono-code text-sm text-[var(--ink)]">358</dd>
              </div>
              <div>
                <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-faint)]">Hidden payload</dt>
                <dd className="mt-1 font-mono-code text-sm text-[var(--amber)]">357 UTF-8 bytes</dd>
              </div>
              <div>
                <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-faint)]">Training loop</dt>
                <dd className="mt-1 font-mono-code text-sm text-[var(--teal)]">50 epochs, sigmoid</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Signature cinematic-scroll dissection */}
        <SpecimenScroll />

        {/* Live Encoder / Decoder Workbench */}
        <section id="workbench" className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--amber)]">
                Interactive tool
              </p>
              <h2 className="font-display mt-2 text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
                Encoder &amp; decoder workbench
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                Hide any short UTF-8 message or code snippet inside an emoji or letter, or paste an encoded emoji to pull the original bytes back out. Everything runs locally in your browser with no backend or tracking.
              </p>
            </div>
            <CopyEyeButton label="Copy 👀 sample" compact />
          </div>

          <Suspense
            fallback={
              <div className="surface-panel rounded-md p-6 font-mono-code text-xs text-[var(--ink-muted)]">
                Loading workbench...
              </div>
            }
          >
            <EyeNuNetWorkbench />
          </Suspense>
        </section>

        {/* Interactive 50-epoch neuron simulator */}
        <section id="simulator" className="border-t border-[var(--rule)] bg-[var(--surface)]/50">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <div className="mb-8 max-w-2xl">
              <p className="font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--teal)]">
                Verify the math
              </p>
              <h2 className="font-display mt-2 text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
                Does the hidden code actually learn?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                Yes. It is a classic single-layer sigmoid neuron trained with batch gradient descent (using a step size of 1.0). There is no bias term and no hidden layer, so it can only learn linearly separable patterns, which is why I think of it as an ancestor of modern neural networks.
              </p>
            </div>

            <NeuronSimulator />
          </div>
        </section>

        {/* Encoding mechanics & honest caveats */}
        <section id="how-it-works" className="border-t border-[var(--rule)]">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div>
                <p className="font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--amber)]">
                  Unicode mapping
                </p>
                <h2 className="font-display mt-2 text-4xl leading-tight text-[var(--ink)]">
                  How one byte becomes one invisible character
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  Unicode reserves 256 Variation Selector code points meant to tell fonts which glyph variant to pick. Because a byte has exactly 256 possible values (0 to 255), we can map every UTF-8 byte 1-to-1 onto a variation selector appended right after a visible emoji.
                </p>

                <div className="mt-6 overflow-hidden rounded border border-[var(--rule)]">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[var(--rule)] bg-[var(--surface)] font-mono-code text-[var(--ink-muted)]">
                      <tr>
                        <th className="px-4 py-2.5 font-medium">Byte range</th>
                        <th className="px-4 py-2.5 font-medium">Unicode block</th>
                        <th className="px-4 py-2.5 font-medium">Formula</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--rule)] bg-[var(--bg)] font-mono-code">
                      <tr>
                        <td className="px-4 py-3 text-[var(--teal)]">0x00 .. 0x0F</td>
                        <td className="px-4 py-3 text-[var(--ink)]">VS1 .. VS16 (U+FE00..U+FE0F)</td>
                        <td className="px-4 py-3 text-[var(--ink-muted)]">0xFE00 + byte</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-[var(--amber)]">0x10 .. 0xFF</td>
                        <td className="px-4 py-3 text-[var(--ink)]">VS17 .. VS256 (U+E0100..U+E01EF)</td>
                        <td className="px-4 py-3 text-[var(--ink-muted)]">0xE0100 + (byte - 16)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="surface-panel rounded-md p-6">
                <h3 className="text-base font-medium text-[var(--ink)]">
                  A few honest limits before you paste it everywhere
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                  <li>
                    Some chat apps, social feeds, and text sanitizers strip unknown variation selectors, so the hidden bytes only survive on platforms that keep raw UTF-8 (GitHub Markdown, code editors, terminals, most browsers).
                  </li>
                  <li>
                    Variation selectors are not encryption. Anyone who inspects the string with this page or a short Python/Node script can read the payload immediately.
                  </li>
                  <li>
                    The C++ snippet inside the {EYE_CARRIER} emoji is the training loop only. It assumes helper functions (<code className="font-mono-code text-[var(--ink)]">sigmoid</code>, <code className="font-mono-code text-[var(--ink)]">sigmoid_d</code>, <code className="font-mono-code text-[var(--ink)]">dot</code>, <code className="font-mono-code text-[var(--ink)]">transpose</code>) and matrices (<code className="font-mono-code text-[var(--ink)]">X</code>, <code className="font-mono-code text-[var(--ink)]">W</code>, <code className="font-mono-code text-[var(--ink)]">y</code>) are defined elsewhere. You can find a runnable version in <code className="font-mono-code text-[var(--ink)]">examples/eye_neuron.cpp</code> inside the repo.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--rule)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 py-10 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <div>
            <p className="text-[var(--ink)]">
              Eye NuNet by Samin Yasar Al Sami (Samin Sami)
            </p>
            <p className="mt-1">
              2nd-year B.Sc. CSE student at Daffodil International University, Dhaka, Bangladesh. Encoding concept based on Paul Butler&apos;s MIT-licensed{" "}
              <a
                href="https://github.com/paulgb/emoji-encoder"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[var(--ink)]"
              >
                emoji-encoder
              </a>
              .
            </p>
          </div>

          <div className="flex items-center gap-4 font-mono-code">
            <a href="https://saminsami.tech" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">
              saminsami.tech
            </a>
            <a href="https://github.com/Saminsami73/Eye_NuNet" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">
              Repository
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
