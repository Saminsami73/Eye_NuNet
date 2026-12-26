# Eye NuNet

The smallest ancestor of a neural network inside an emoji.

On screen, it looks like a single eye emoji. Underneath, 357 invisible Unicode variation selectors hold the exact UTF-8 bytes of a C++ single-neuron gradient descent loop.

Made by **Samin Yasar Al Sami (Samin Sami)**, a 2nd-year B.Sc. CSE student at Daffodil International University, Dhaka, Bangladesh.

## Copy the emoji

Copy the character inside the block below. It holds 358 Unicode code points (`U+1F440` followed by 357 variation selectors), so make sure you highlight the whole line when copying. The raw file is also saved at [`specimen/eye_nunet.txt`](specimen/eye_nunet.txt).

```text
👀󠅙󠅞󠅤󠄐󠅝󠅑󠅙󠅞󠄘󠅙󠅞󠅤󠄐󠅑󠅢󠅗󠅓󠄜󠄐󠅓󠅟󠅞󠅣󠅤󠄐󠅓󠅘󠅑󠅢󠄐󠄚󠄐󠅑󠅢󠅗󠅦󠅋󠅍󠄙󠄐󠅫󠄐󠄐󠄐󠄐︊󠄐󠄐󠄐󠄐󠅖󠅟󠅢󠄐󠄘󠅥󠅞󠅣󠅙󠅗󠅞󠅕󠅔󠄐󠅙󠄐󠄭󠄐󠄠󠄫󠄐󠅙󠄐󠄑󠄭󠄐󠄥󠄠󠄫󠄐󠄛󠄛󠅙󠄙󠄐󠅫󠄐󠄐󠄐󠄐󠄐󠄐󠄐󠄐︊󠄐󠄐󠄐󠄐󠄐󠄐󠄐󠄐󠅦󠅕󠅓󠅤󠅟󠅢󠄬󠅖󠅜󠅟󠅑󠅤󠄮󠄐󠅔󠄐󠄭󠄐󠅣󠅙󠅗󠅝󠅟󠅙󠅔󠄘󠅔󠅟󠅤󠄘󠅈󠄜󠄐󠅇󠄜󠄐󠄤󠄜󠄐󠄤󠄜󠄐󠄡󠄐󠄙󠄐󠄙󠄫︊󠄐󠄐󠄐󠄐󠄐󠄐󠄐󠄐󠅦󠅕󠅓󠅤󠅟󠅢󠄬󠅖󠅜󠅟󠅑󠅤󠄮󠄐󠅔󠅏󠄡󠄐󠄭󠄐󠅩󠄐󠄝󠄐󠅔󠄫󠄐󠄐󠄐󠄐󠄐󠄐󠄐︊󠄐󠄐󠄐󠄐󠄐󠄐󠄐󠄐󠅦󠅕󠅓󠅤󠅟󠅢󠄬󠅖󠅜󠅟󠅑󠅤󠄮󠄐󠅔󠅏󠄢󠄐󠄭󠄐󠅔󠅏󠄡󠄐󠄚󠄐󠅣󠅙󠅗󠅝󠅟󠅙󠅔󠅏󠅔󠄘󠅔󠄙󠄫󠄐󠄐󠄐󠄐󠄐󠄐󠄐︊󠄐󠄐󠄐󠄐󠄐󠄐󠄐󠄐󠅦󠅕󠅓󠅤󠅟󠅢󠄬󠅖󠅜󠅟󠅑󠅤󠄮󠄐󠅇󠅏󠅣󠅑󠅝󠄐󠄭󠄐󠅔󠅟󠅤󠄘󠅤󠅢󠅑󠅞󠅣󠅠󠅟󠅣󠅕󠄘󠄐󠄖󠅈󠅋󠄠󠅍󠄜󠄐󠄤󠄜󠄐󠄤󠄐󠄙󠄜󠄐󠅔󠅏󠄢󠄜󠄐󠄤󠄜󠄐󠄤󠄜󠄐󠄡󠄙󠄫󠄐󠄐󠄐󠄐󠄐󠄐︊󠄐󠄐󠄐󠄐󠄐󠄐󠄐󠄐󠅇󠄐󠄭󠄐󠅇󠄐󠄛󠄐󠅇󠅏󠅣󠅑󠅝󠄫󠄐󠅭󠄫︊󠅭
```

## What is hidden inside it

If you decode the variation selectors back to UTF-8 bytes, you get this exact C++ loop:

```cpp
int main(int argc, const char * argv[]) {    
    for (unsigned i = 0; i != 50; ++i) {        
        vector<float> d = sigmoid(dot(X, W, 4, 4, 1 ) );
        vector<float> d_1 = y - d;       
        vector<float> d_2 = d_1 * sigmoid_d(d);       
        vector<float> W_sam = dot(transpose( &X[0], 4, 4 ), d_2, 4, 4, 1);      
        W = W + W_sam; };
}
```

Line by line, it is a 50-epoch batch gradient descent loop for a single-layer sigmoid neuron:

1. `dot(X, W, 4, 4, 1)` multiplies a 4x4 input matrix `X` by a 4x1 weight vector `W`, then `sigmoid(...)` squashes the output into `(0, 1)`.
2. `d_1 = y - d` computes the error between the target vector `y` and prediction `d`.
3. `d_2 = d_1 * sigmoid_d(d)` scales that error by the derivative of sigmoid at `d`.
4. `W_sam = dot(transpose(&X[0], 4, 4), d_2, 4, 4, 1)` maps the delta back onto the weights using the transposed input matrix.
5. `W = W + W_sam` updates the weights for the next epoch.

One honest note: the embedded snippet is only the loop body. It uses C++ syntax (`vector<float>`) and assumes headers (`<vector>`, `<cmath>`), matrices (`X`, `W`, `y`), and helper functions (`sigmoid`, `sigmoid_d`, `dot`, `transpose`) are defined elsewhere. If you want to compile and run the same loop locally, use [`examples/eye_neuron.cpp`](examples/eye_neuron.cpp).

## How the encoding works

Unicode sets aside 256 variation selector code points meant to tell fonts which visual variant of a character to display. Because a single byte also has 256 possible values (`0` to `255`), every UTF-8 byte maps 1-to-1 onto a variation selector appended right after a visible carrier emoji:

| Byte range | Unicode block | Mapping formula |
| --- | --- | --- |
| `0x00` to `0x0F` | VS1 to VS16 (`U+FE00` to `U+FE0F`) | `0xFE00 + byte` |
| `0x10` to `0xFF` | VS17 to VS256 (`U+E0100` to `U+E01EF`) | `0xE0100 + (byte - 16)` |

For Eye NuNet:

| Field | Value |
| --- | --- |
| Visible carrier | `👀` (`U+1F440`) |
| Hidden bytes | 357 UTF-8 bytes |
| Total code points | 358 |
| BMP selectors (`0x00..0x0F`) | 7 (newline bytes 0x0A) |
| Supplement selectors (`0x10..0xFF`) | 350 |
| Encryption | None (plain encoding, readable by anyone who inspects code points) |

## Decode it yourself in 10 lines

You do not need to trust the web app to check what is inside `specimen/eye_nunet.txt`.

Node.js:

```bash
node scripts/verify_emoji.mjs
```

Python one-liner:

```bash
python -c "s=open('specimen/eye_nunet.txt',encoding='utf-8').read(); b=bytearray(ord(c)-0xFE00 if 0xFE00<=ord(c)<=0xFE0F else ord(c)-0xE0100+16 for c in s[1:] if 0xFE00<=ord(c)<=0xFE0F or 0xE0100<=ord(c)<=0xE01EF); print(b.decode('utf-8'))"
```

## Compile the standalone C++ example

```bash
g++ -std=c++17 -O2 examples/eye_neuron.cpp -o eye_neuron
./eye_neuron
```

It runs the exact 50-epoch loop on a small 4x4 sample dataset and prints the learned weights alongside predicted vs target values.

## Web app: encoder, decoder, and 50-epoch simulator

This repository includes a Next.js static site configured for Netlify (`output: "export"` with `netlify.toml`). It runs completely in the browser with no backend:

- **Specimen dissection:** scroll through the opening plate to watch the first 24 variation selector bytes unpack radially from the eye emoji into the annotated C++ loop. Reduced motion and mobile views show the full layout stacked cleanly.
- **Encoder and decoder workbench:** hide any short UTF-8 text or code snippet inside an emoji or plain letter, load the Eye NuNet preset with one click, and inspect the exact `U+...` code points and hex bytes.
- **50-epoch simulator:** step through all 50 iterations of the loop on a sample 4x4 dataset with a live mean squared error curve and prediction bars.

### Run locally

```bash
npm install
npm run dev
```

Run tests and verify the emoji round-trip:

```bash
npm run verify:eye
npm test
npm run build
```

The static production build is written to `out/`.

### Deploy on Netlify

The repo includes a ready [`netlify.toml`](netlify.toml):

- Build command: `npm run build`
- Publish directory: `out`
- Node version: `20`

Connect the GitHub repository in Netlify and it will build and deploy as a static site automatically.

## Project structure

```text
Eye_NuNet/
├── app/
│   ├── emoji.ts                    # Carrier emoji and alphabet lists
│   ├── encoding.ts                 # Variation selector byte encoder/decoder
│   ├── encoding.test.ts            # Vitest round-trip and simulation tests
│   ├── encoder-decoder-content.tsx # Interactive encoder/decoder workbench
│   ├── eye-nunet-payload.ts        # Specimen constant, byte inspector, 50-epoch sim
│   ├── globals.css                 # Darkroom drafting desk theme and typography
│   ├── layout.tsx                  # SEO metadata, OpenGraph tags, fonts
│   └── page.tsx                    # Main page layout
├── components/
│   ├── copy-eye-button.tsx         # One-click clipboard copy for the 358-cp emoji
│   ├── emoji-selector.tsx          # Carrier picker buttons
│   ├── specimen-scroll.tsx         # Scroll-driven dissection plate
│   └── neuron-simulator.tsx        # Interactive 50-epoch training visualizer
├── examples/
│   └── eye_neuron.cpp              # Standalone runnable C++ version of the loop
├── scripts/
│   └── verify_emoji.mjs            # CLI round-trip check
├── specimen/
│   └── eye_nunet.txt               # Raw copy-pasteable Eye NuNet emoji (UTF-8)
├── netlify.toml                    # Netlify static deploy configuration
├── next.config.mjs                 # Next.js static export config
├── LICENSE                         # MIT License
└── README.md
```

## Limits and caveats

- **Platforms strip selectors:** many chat apps and social media feeds remove unrecognized variation selectors when you paste text. GitHub Markdown, code editors, terminals, and most browsers preserve raw UTF-8 properly.
- **Not encryption:** variation selectors only hide text from casual viewing. Any script or decoder tool reads them immediately.
- **Single-neuron scope:** without a bias term or hidden layer, this neuron can only fit linearly separable patterns. It shows the core gradient-descent update loop clearly, not a full deep network.

## Credits and license

The Unicode variation selector encoding technique and original Next.js starter come from Paul Butler's MIT-licensed [`emoji-encoder`](https://github.com/paulgb/emoji-encoder). The original MIT copyright notice is preserved in [`LICENSE`](LICENSE).

Eye NuNet design, scroll dissection, byte inspector, 50-epoch simulator, standalone C++ example, and documentation are by Samin Yasar Al Sami (Samin Sami).

- GitHub: [Saminsami73](https://github.com/Saminsami73)
- Website: [saminsami.tech](https://saminsami.tech)
- Email: samin.sami@10x.ai
