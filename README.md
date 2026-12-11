<h1 align="center">Meloryn: project page</h1>

<p align="center">The website for Meloryn, an original 2D platformer dreamed frame by frame by a 180M-parameter world model.</p>

<p align="center">
  <a href="https://github.com/whoashish115/meloryn-world">Code</a> ·
  <a href="https://huggingface.co/whoashish115/Meloryn-180M">Model</a> ·
  <a href="https://huggingface.co/spaces/whoashish115/Meloryn">Space</a> ·
  <a href="https://wandb.ai/whoashish115/meloryn">Weights &amp; Biases</a> ·
  <a href="https://huggingface.co/collections/whoashish115/meloryn-6b099479117a4352e659617c">Collection</a>
</p>

<p align="center"><img src="public/media/worlds-dream.gif" alt="All eight worlds: the real game above, the model's dream below" width="100%"></p>

## Run

```powershell
npm install
npm run dev      # http://localhost:3123
npm run build    # the static site, in ./out
```

Next.js (App Router), exported as a static site. Fonts: Pixelify Sans for headings, Nunito for text, JetBrains Mono for
code. Day and night themes.

## The page

Abstract, environment, method, training (with the training curves), experiments, related work, limitations,
acknowledgements, citation and references.

## Updating

- **Numbers.** Every number on the page comes from the final evaluation reports (`eval/` in the model repo) and the
  training logs. Change them together with the code repo's README.
- **Training curves.** `app/curves.ts`, made from the training logs (the same values that went to Weights & Biases).
- **Pictures.** `python make_site_media.py` in the code repo rewrites `public/media/`: gameplay GIFs, frames, Lumi's
  animations, the monsters and the tiles. `worlds-dream.gif` is the final evaluation GIF (real game above, dream
  below, every world). `lumi-chibi.webp` is the picture above the title.
