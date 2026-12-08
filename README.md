# Meloryn project page

The project page for Meloryn: a small 2D platformer I made, and a 180M-parameter world model that learned to play it
back frame by frame from the buttons you press.

## Links

- Code: [meloryn-world](https://github.com/whoashish115/meloryn-world) (the game, the model, training and the players)
- Model weights, evaluation reports and examples: [whoashish115/Meloryn-180M](https://huggingface.co/whoashish115/Meloryn-180M)
- Demo: [Meloryn World](https://huggingface.co/spaces/whoashish115/Meloryn) (Hugging Face Space)
- Everything together: [Meloryn collection](https://huggingface.co/collections/whoashish115/meloryn-6b099479117a4352e659617c)

These are private for now.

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
