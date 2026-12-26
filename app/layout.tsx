import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Eye NuNet | A Single-Neuron Loop Hidden Inside an Emoji",
  description:
    "Eye NuNet hides a 357-byte C++ single-neuron gradient descent loop inside a single 👀 emoji using Unicode variation selectors. Encode, decode, and inspect bytes in your browser.",
  keywords: [
    "Eye NuNet",
    "emoji encoder",
    "Unicode variation selectors",
    "neural network in an emoji",
    "C++ single neuron",
    "text steganography",
    "Samin Sami",
    "Samin Yasar Al Sami",
  ],
  authors: [{ name: "Samin Yasar Al Sami (Samin Sami)", url: "https://saminsami.tech" }],
  openGraph: {
    title: "Eye NuNet | The Smallest Ancestor of a Neural Network Inside an Emoji",
    description:
      "358 Unicode code points: one visible 👀 emoji carrying 357 hidden UTF-8 bytes of a C++ single-neuron training loop.",
    type: "website",
    siteName: "Eye NuNet",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eye NuNet | Single-Neuron Loop Inside an Emoji",
    description:
      "Encode and decode hidden UTF-8 payloads inside emojis using Unicode variation selectors.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>👀</text></svg>"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#d89b44]/30 selection:text-[#ebe8e0]">
        {children}
      </body>
    </html>
  )
}
