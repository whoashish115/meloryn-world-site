import {
  AttentionMask, CopyButton, HorizonChart, Monsters, Navbar, NoiseFigure, PixelIcon, Reveal, SpriteViewer, TrainingCurve,
} from "./ui";
import { CURVES } from "./curves";

const TITLE = "Meloryn: a platformer dreamed by a neural network";

const BIBTEX = `@misc{meloryn2026,
  title  = {Meloryn: a platformer dreamed by a neural network},
  author = {Ashish Kumar},
  year   = {2026},
  url    = {https://github.com/whoashish115/meloryn-world}
}`;

// Equations as native MathML (rendered by the browser, no math library needed).
const EQ1 = `<math display="block"><msub><mi>x</mi><mi>t</mi></msub><mo>=</mo><mo>(</mo><mn>1</mn><mo>−</mo><mi>t</mi><mo>)</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>t</mi><mi>ε</mi></math>`;
const EQ2 = `<math display="block"><mi>ℒ</mi><mo>=</mo><mi>𝔼</mi><msup><mrow><mo>‖</mo><msub><mi>v</mi><mi>θ</mi></msub><mo>(</mo><msub><mi>x</mi><mi>t</mi></msub><mo>,</mo><mi>t</mi><mo>,</mo><mi>a</mi><mo>)</mo><mo>−</mo><mo>(</mo><mi>ε</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub><mo>)</mo><mo>‖</mo></mrow><mn>2</mn></msup></math>`;

// Pixels right k frames ahead (acc@k): runs/*/eval/report.json, final run of 27 Nov 2026.
const RESULTS: { name: string; color: string; points: [number, number][] }[] = [
  { name: "Coarse (base)", color: "var(--muted)", points: [[1, 0.9985], [8, 0.985], [32, 0.913]] },
  { name: "Fine (sharp, final)", color: "var(--accent)", points: [[1, 0.9976], [8, 0.99], [32, 0.874]] },
];

// [authors, title, where, link]; every link checked against the paper's own page (23 Dec 2026)
const REFS: [string, string, string, string][] = [
  ["D. Ha and J. Schmidhuber", "World Models", "arXiv:1803.10122, 2018", "https://arxiv.org/abs/1803.10122"],
  ["D. Valevski, Y. Leviathan, M. Arar, S. Fruchter", "Diffusion Models Are Real-Time Game Engines", "arXiv:2408.14837, 2024", "https://arxiv.org/abs/2408.14837"],
  ["E. Alonso, A. Jelley, V. Micheli, A. Kanervisto, A. Storkey, T. Pearce, F. Fleuret", "Diffusion for World Modeling: Visual Details Matter in Atari", "NeurIPS, 2024", "https://arxiv.org/abs/2405.12399"],
  ["J. Bruce et al.", "Genie: Generative Interactive Environments", "ICML, 2024", "https://arxiv.org/abs/2402.15391"],
  ["Decart and Etched", "Oasis: A Universe in a Transformer", "Technical report, 2024", "https://oasis-model.github.io/"],
  ["V. Micheli, E. Alonso, F. Fleuret", "Transformers are Sample-Efficient World Models", "ICLR, 2023", "https://arxiv.org/abs/2209.00588"],
  ["B. Chen, D. Martí Monsó, Y. Du, M. Simchowitz, R. Tedrake, V. Sitzmann", "Diffusion Forcing: Next-token Prediction Meets Full-Sequence Diffusion", "NeurIPS, 2024", "https://arxiv.org/abs/2407.01392"],
  ["W. Peebles and S. Xie", "Scalable Diffusion Models with Transformers", "ICCV, 2023", "https://arxiv.org/abs/2212.09748"],
  ["Y. Lipman, R. T. Q. Chen, H. Ben-Hamu, M. Nickel, M. Le", "Flow Matching for Generative Modeling", "ICLR, 2023", "https://arxiv.org/abs/2210.02747"],
  ["X. Liu, C. Gong, Q. Liu", "Flow Straight and Fast: Learning to Generate and Transfer Data with Rectified Flow", "ICLR, 2023", "https://arxiv.org/abs/2209.03003"],
  ["J. Su, Y. Lu, S. Pan, A. Murtadha, B. Wen, Y. Liu", "RoFormer: Enhanced Transformer with Rotary Position Embedding", "arXiv:2104.09864, 2021", "https://arxiv.org/abs/2104.09864"],
  ["D. P. Kingma and M. Welling", "Auto-Encoding Variational Bayes", "ICLR, 2014", "https://arxiv.org/abs/1312.6114"],
];
const C = ({ n }: { n: number }) => <a className="cite" href={`#ref-${n}`}>[{n}]</a>;

const SPARKLES = [
  [6, 18], [14, 64], [22, 30], [80, 22], [88, 70], [93, 40], [70, 12], [35, 80], [60, 86], [48, 8],
];

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="wrap" id="top">
        {/* ------------------------------------------------------------------ hero */}
        <header className="hero">
          <div className="sparkles" aria-hidden="true">
            {SPARKLES.map(([x, y], i) => (
              <i key={i} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(i * 0.37) % 2.6}s` }} />
            ))}
          </div>
          <img className="hero-girl" src="/media/lumi-chibi.webp" alt="Lumi sitting and thinking" width={159} height={220} />
          <h1>
            <span className="accent">Meloryn</span>: a platformer dreamed by a neural network
          </h1>
          <div className="links">
            <a className="btn" href="https://github.com/whoashish115/meloryn-world" target="_blank" rel="noopener"><PixelIcon name="code" />Code</a>
            <a className="btn" href="https://huggingface.co/spaces/whoashish115/Meloryn-World" target="_blank" rel="noopener"><PixelIcon name="play" />Demo Space</a>
            <a className="btn" href="#experiments"><PixelIcon name="chart" />Results</a>
            <a className="btn" href="#citation"><PixelIcon name="quote" />BibTeX</a>
          </div>
          <p className="tldr">
            <b>TL;DR</b> We build an original platformer, let a scripted player stream unlimited labelled
            gameplay into training, and train a 180M-parameter diffusion transformer to draw the next frame from
            your button presses, so the game can be <em>played inside the network</em>. It trained on online cloud GPUs in
            about 38 H100-equivalent hours (about $110), gets 99.0% of pixels right eight frames ahead, and plays at about 10 frames
            per second on an RTX 3050.
          </p>
        </header>

        <Reveal as="figure" className="teaser">
          <div className="frame">
            <img className="px day" src="/media/gameplay-day.gif" alt="A day level of Meloryn being played" />
            <img className="px night" src="/media/gameplay-night.gif" alt="A night level of Meloryn being played" />
          </div>
          <div className="native">
            <span className="arrow-up" aria-hidden="true">▲</span>
            <div className="one-to-one">
              <img className="px day" src="/media/gameplay-day.gif" width={256} height={144} alt="The game at its real size, 256 by 144 pixels" />
              <img className="px night" src="/media/gameplay-night.gif" width={256} height={144} alt="The night game at its real size, 256 by 144 pixels" />
            </div>
            <p className="note">
              <span className="label">Actual size · 256×144</span>
              The view above is magnified. This is the game at 1:1, one screen pixel per game pixel: exactly what
              the world model sees and must predict, 20 times per second.
            </p>
          </div>
          <figcaption className="caption">
            <b>Figure 1.</b> The real game, played by the scripted agent that generates all training data (toggle
            day/night in the navbar). How closely the model&apos;s dream follows it is measured
            in <a href="#experiments">Experiments</a>.
          </figcaption>
        </Reveal>

        <Reveal className="stats">
          <div className="stat"><div className="v">256×144</div><div className="k">pixels per frame</div></div>
          <div className="stat"><div className="v">12</div><div className="k">actions</div></div>
          <div className="stat"><div className="v">180M</div><div className="k">parameters</div></div>
          <div className="stat"><div className="v">576</div><div className="k">tokens / frame</div></div>
          <div className="stat"><div className="v">38</div><div className="k">H100-equivalent hours</div></div>
          <div className="stat"><div className="v">$110</div><div className="k">training cost, H100-equivalent</div></div>
          <div className="stat"><div className="v">95M</div><div className="k">frames seen in training</div></div>
        </Reveal>

        {/* ------------------------------------------------------------------ abstract */}
        <Reveal as="section" id="abstract">
          <h2><span className="num">01</span>Abstract</h2>
          <p className="lead">
            Neural world models can stand in for game engines, but most results rely on large compute budgets or
            recorded human play. We study the small end of the spectrum. We introduce <b>Meloryn</b>, an original
            procedurally generated platformer designed to be learned, and train an action-conditioned world model
            for it end to end on online cloud GPUs, in about 38 H100-equivalent hours (about $110 at $2.89 per H100-hour), 29 of them spent on the world model. A
            scripted agent streams an unlimited supply of action-labelled clips directly into training, so no
            dataset is stored. A convolutional tokenizer maps each 256×144 frame to an 8×36×64 latent and decodes
            per-pixel <em>palette</em> logits, keeping pixel art exact. A spatiotemporal diffusion transformer with
            causal temporal attention predicts the next latent from the previous frames and the player&apos;s
            action; it is trained with rectified flow and per-frame noise levels in the style of diffusion
            forcing, first with coarse tokens and then grown to finer tokens and 31 frames of memory, and samples
            interactively from a cached context. The final model gets 99.76% of pixels right one frame ahead and
            99.0% eight frames ahead, gets 99.1% of the pixels around the heroine right four frames ahead, reacts to
            the keys about like the real game, and plays at about 10 frames per second on an RTX 3050 with two
            drawing steps.
          </p>
          <h3>Contributions</h3>
          <ul className="clean">
            <li>An original, deterministic, headless 2D platformer that generates about 3,400 labelled frames per second on one CPU core.</li>
            <li>A palette-classification frame tokenizer, designed to keep decoded pixel art free of blur.</li>
            <li>A compact causal diffusion transformer world model with cached context for interactive play.</li>
            <li>A resumable two-phase training recipe for a cloud GPU, with scripts for a RunPod H100.</li>
            <li>An evaluation of fidelity, controllability, game events and speed, with the final numbers on this page.</li>
          </ul>
        </Reveal>

        {/* ------------------------------------------------------------------ environment */}
        <Reveal as="section" id="environment">
          <h2><span className="num">02</span>Environment</h2>
          <p>
            The game was designed from scratch to be learned, so every pixel is original and every frame carries an exact
            action label. Each level is generated from a seed in one of eight worlds (meadow, night, forest, stone,
            desert, snow, space, and a violet castle with the final boss), with pits, block stairs, pillars, one-way
            platforms, springs, crumbling blocks, spikes, light motes and heart pick-ups, and ends at a glowing
            portal. Seven kinds of monster and the boss live in them. The heroine, Lumi, can run, jump with variable
            height and slash; she has three hearts.
          </p>
          <figure>
            <SpriteViewer />
            <figcaption className="caption"><b>Figure 2.</b> Lumi (12×16 px) shown at 4×: her five animations.</figcaption>
          </figure>
          <div>
            <div className="table-wrap" style={{ marginTop: 22 }}>
              <table>
                <caption><b>Table 1.</b> Environment.</caption>
                <thead><tr><th>Property</th><th>Value</th></tr></thead>
                <tbody>
                  <tr><td>Resolution</td><td>256×144, 16-px tiles</td></tr>
                  <tr><td>Frame rate</td><td>20 fps</td></tr>
                  <tr><td>Actions</td><td>12 = move {"{none, ←, →}"} × jump × slash</td></tr>
                  <tr><td>Palette</td><td>252 colors</td></tr>
                  <tr><td>Level length</td><td>80 to 125 tiles</td></tr>
                  <tr><td>Worlds</td><td>8, the last with a boss</td></tr>
                  <tr><td>Monsters</td><td>7 kinds + the boss</td></tr>
                  <tr><td>Simulation</td><td>about 3,400 frames/s on one CPU core</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <Monsters />
          <figure style={{ marginTop: 26 }}>
            <div className="frame">
              <img className="px shrinks day" loading="lazy" src="/media/worlds-dream-day.gif" alt="The eight worlds, each as the real game above and the model's dream below" />
              <img className="px shrinks night" loading="lazy" src="/media/worlds-dream-night.gif" alt="The eight worlds, each as the real game above and the model's dream below" />
            </div>
            <figcaption className="caption"><b>Figure 3.</b> The eight worlds in the final evaluation: in each pair the real
              game is on top and the final model&apos;s dream of the same inputs below it. Meadow, night, forest and stone
              (top row); desert, snow, space and the castle with its boss (bottom row).</figcaption>
          </figure>
          <h3>Data collection</h3>
          <p>
            A scripted player mixes goal-directed play (running, jumping gaps and walls, slashing nearby monsters,
            with a per-life skill level) with random held actions and idle periods, so that each action appears in
            varied situations, including deaths, respawns and level transitions. Half of the time it plays more like
            a person: it goes left as readily as right, stops, turns around, and taps or holds jump (on its own the
            scripted player pressed left only 5% of the time). CPU data-loader workers simulate 16 games
            each and emit random 16-frame windows (32 in the fine phase); nothing is written to disk.
          </p>
        </Reveal>

        {/* ------------------------------------------------------------------ method */}
        <Reveal as="section" id="method">
          <h2><span className="num">03</span>Method</h2>
          <div className="pipeline" role="img" aria-label="Game to clips to tokenizer to dynamics to dream">
            <div className="stage"><span className="label">Game</span><span>scripted agent, procedural levels</span></div>
            <div className="wire" />
            <div className="stage"><span className="label">Clips</span><span>16 or 32 frames + actions</span></div>
            <div className="wire" />
            <div className="stage"><span className="label">Tokenizer</span><span>256×144 → 8×36×64</span></div>
            <div className="wire" />
            <div className="stage"><span className="label">Dynamics</span><span>causal diffusion transformer</span></div>
            <div className="wire" />
            <div className="stage"><span className="label">Dream</span><span>next frame, 2 steps</span></div>
          </div>
          <p className="caption"><b>Figure 4.</b> Training pipeline. At play time, the first two stages are replaced by
            the keyboard and the model&apos;s own previous frames.</p>

          <h3>3.1 Palette tokenizer</h3>
          <p>
            A convolutional autoencoder <C n={12} /> with two 2× downsampling stages maps a frame to an 8-channel
            latent of 36×64. Instead of regressing RGB, the decoder outputs logits over the 252 palette colors at
            every pixel and is trained with cross-entropy and a small KL term; decoding takes the arg-max, so
            outputs are always valid pixel art. Rare colors count more in the loss, because the heroine covers only 0.5% of
            the pixels. Latents are normalised per channel before dynamics training.
          </p>

          <h3>3.2 Spatiotemporal diffusion transformer</h3>
          <p>
            Latents are split into 4×4 patches (144 tokens per frame, one per 16×16-pixel game tile) with 2-D
            sinusoidal positions; the final model uses 2×2 patches (576 tokens, one per 8×8 pixels; Section 4). Each of the
            12 blocks applies spatial self-attention within a frame, causal temporal attention across frames with
            rotary positions <C n={11} />, and an MLP; all three are modulated by adaptive layer norm <C n={8} /> from
            the sum of the frame&apos;s noise-level embedding and the embedding of the action that produced it.
          </p>
          <div className="grid2">
            <figure>
              <AttentionMask />
              <figcaption className="caption">
                <b>Figure 5.</b> Causal temporal attention, drawn for 16 frames (the final model uses 32: 31 remembered
                frames and the new one). Each frame attends to itself and earlier frames, never to the future, so past
                frames are cached while a new frame is denoised. Hover a row to follow one frame.
              </figcaption>
            </figure>
            <div>
              <h3 style={{ marginTop: 0 }}>3.3 Objective</h3>
              <p>Rectified flow <C n={9} /><C n={10} /> interpolates between data and noise and regresses the velocity:</p>
              <div className="eq">
                <span className="m" dangerouslySetInnerHTML={{ __html: EQ1 }} />
                <span className="eqn">(1)</span>
              </div>
              <div className="eq">
                <span className="m" dangerouslySetInnerHTML={{ __html: EQ2 }} />
                <span className="eqn">(2)</span>
              </div>
            </div>
          </div>
          <p>
            Following diffusion forcing <C n={7} />, every frame in a clip has its own noise level. Each clip gets a
            random prefix of nearly clean context frames (t &lt; 0.1) and independent logit-normal noise on the rest;
            the loss is applied to the noised frames. This is meant to match play (clean history, noisy next frame)
            while training robustness to the model&apos;s own imperfect history. Actions are dropped 10% of the time,
            enabling classifier-free guidance on control. Latent cells that held the heroine, monsters or motes one frame earlier get nine times
            the weight of the others.
          </p>
          <figure>
            <NoiseFigure />
            <figcaption className="caption">
              <b>Figure 6.</b> One training clip (real frames) with sampled noise levels. Outlined frames are context;
              the rest are denoised.
            </figcaption>
          </figure>

          <h3>3.4 Interactive sampling</h3>
          <p>
            Because no frame attends to the future, each past frame is encoded once and its temporal keys and values are kept in
            a ring buffer (15 frames for the coarse model, 31 for the final one). The new frame is integrated from
            noise with Euler steps, each a single-frame forward pass, and the whole frame is recorded once as a GPU
            graph and replayed. Two steps are used for play: one leaves the world empty (Section 5). Context frames receive light noise
            (t = 0.04) for stability.
          </p>
          <div className="table-wrap">
            <table>
              <caption><b>Table 2.</b> Model configuration.</caption>
              <thead><tr><th>Component</th><th>Setting</th><th className="num">Params</th></tr></thead>
              <tbody>
                <tr><td>Tokenizer</td><td>channels 32-64-128, f = 4, 8 latent channels, palette decoder</td><td className="num">≈1.7M</td></tr>
                <tr><td>Dynamics</td><td>width 768, 12 blocks, 12 heads, patch 4 then 2, context 15 then 31</td><td className="num">≈180M</td></tr>
                <tr><td>Conditioning</td><td>adaLN-Zero from noise level + action (13 incl. null)</td><td className="num">in dynamics</td></tr>
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* ------------------------------------------------------------------ training */}
        <Reveal as="section" id="training">
          <h2><span className="num">04</span>Training on one GPU</h2>
          <p>
            Training ran on online cloud GPUs, about 38 H100-equivalent hours in all (about $110 at $2.89 per H100-hour). About 29 of those
            trained the world model, in two phases on the same 180M weights. The coarse phase (one
            token per 16×16 pixels, 15 frames or 0.75 s of memory) learns physics and controls cheaply and ran to
            step 47,445. Its weights were then grown to one token per 8×8 pixels with 31 frames (1.55 s) of memory,
            enough to hold Lumi&apos;s 24-frame invulnerability, and the fine phase ran to step 183,057 (about 47
            million frames), ending with a learning-rate cool-down.
          </p>
          <p>
            From 7 h into the coarse phase and 5 h into the fine phase, 30% of the steps started from the
            model&apos;s own dreamed frames, so errors do not pile up in play. Training ran as a service on the
            server: it resumed after crashes, made backups, and deleted the server once the final backup was
            verified.
          </p>
          <div className="grid2">
            <div className="table-wrap" style={{ marginTop: 0 }}>
              <table>
                <caption><b>Table 3.</b> Compute used.</caption>
                <thead><tr><th>Item</th><th>Value</th></tr></thead>
                <tbody>
                  <tr><td>GPUs</td><td>online cloud GPUs</td></tr>
                  <tr><td>Compute in all</td><td>about 38 H100-equivalent hours</td></tr>
                  <tr><td>World-model training</td><td>about 29 H100-equivalent hours</td></tr>
                  <tr><td>Cost, H100-equivalent</td><td>about $110 in all, $84 for the world model ($2.89 per H100-hour)</td></tr>
                  <tr><td>Coarse phase</td><td>to step 47,445</td></tr>
                  <tr><td>Fine phase</td><td>to step 183,057 (about 47M frames)</td></tr>
                </tbody>
              </table>
            </div>
            <div className="table-wrap" style={{ marginTop: 0 }}>
              <table>
                <caption><b>Table 4.</b> Optimisation.</caption>
                <thead><tr><th>Setting</th><th>Value</th></tr></thead>
                <tbody>
                  <tr><td>Optimizer</td><td>AdamW, β = (0.9, 0.99), wd 0.01</td></tr>
                  <tr><td>Learning rate</td><td>1k-step warm-up, cool-down at the end of the fine phase</td></tr>
                  <tr><td>Batch</td><td>coarse 64 clips × 16 frames, fine 8 clips × 32 frames</td></tr>
                  <tr><td>Precision</td><td>bf16</td></tr>
                  <tr><td>EMA</td><td>0.9999</td></tr>
                  <tr><td>Own-frame steps</td><td>30% (from 7 h coarse, 5 h fine)</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <figure style={{ marginTop: 26 }}>
            <div className="curves">
              <TrainingCurve title="Coarse phase" train={CURVES.coarse.train} val={CURVES.coarse.val} maxStep={47445}
                marks={[{ step: 16651, label: "8 worlds" }]} />
              <TrainingCurve title="Fine phase (final model)" train={CURVES.fine.train} val={CURVES.fine.val} maxStep={183057} />
            </div>
            <div className="legend">
              <span><i className="sw" style={{ background: "var(--muted)" }} />training loss (running mean)</span>
              <span><i className="sw" style={{ background: "var(--accent)" }} />validation loss</span>
              <span><i className="sw" style={{ background: "var(--accent-2)" }} />validation loss on the first game (2 worlds)</span>
            </div>
            <figcaption className="caption"><b>Figure 7.</b> Training curves as logged to Weights &amp; Biases, log scale.
              The coarse phase began on the first version of the game (day and night only); at step 16,651 the game grew
              to eight worlds and the validation set changed with it, so the loss jumps and falls again. The fine phase
              starts from the grown coarse weights and ends at 0.0270.</figcaption>
          </figure>
        </Reveal>

        {/* ------------------------------------------------------------------ experiments */}
        <Reveal as="section" id="experiments">
          <h2><span className="num">05</span>Experiments</h2>
          <p>
            Every number below comes from <code>wm.evaluate</code> on the final checkpoints (27 Nov 2026). The complete
            evaluation, with every metric for both models and the test protocol, is in the{" "}
            <a href="https://github.com/whoashish115/meloryn-world/blob/main/docs/REPORT.md#full-evaluation" target="_blank" rel="noopener">technical report</a>.
            <em> Coarse</em> is the model at the end of its first phase; <em>fine</em> is the final model, grown
            from it.
          </p>
          <div className="table-wrap">
            <table>
              <caption><b>Table 5.</b> Main results (produced by <code>wm.evaluate</code>).</caption>
              <thead><tr><th>Metric</th><th className="num">Coarse (base)</th><th className="num">Fine (sharp, final)</th></tr></thead>
              <tbody>
                <tr><td>Validation flow loss ↓</td><td className="num">0.0416</td><td className="num"><b>0.0270</b></td></tr>
                <tr><td>Pixels right, 1 / 8 / 32 frames ahead ↑</td><td className="num">99.85 / 98.5 / 91.3%</td><td className="num">99.76 / <b>99.0</b> / 87.4%</td></tr>
                <tr><td>Lumi drawn right (pixels in her box), 1 / 4 frames ahead ↑</td><td className="num">93.2 / 78.5%</td><td className="num"><b>99.6 / 99.1%</b></td></tr>
                <tr><td>Reacts to keys, move / jump (1.0 = like the real game)</td><td className="num">1.00 / 4.30</td><td className="num"><b>0.99 / 1.14</b></td></tr>
                <tr><td>Events seen: mote / heart lost / death ↑</td><td className="num">25 / 13 / 75%</td><td className="num"><b>88 / 88 / 100%</b></td></tr>
                <tr><td>Picture intact after 20 s of free play ↑</td><td className="num">98.2%</td><td className="num"><b>99.8%</b></td></tr>
                              </tbody>
            </table>
          </div>
          <div className="grid2" style={{ marginTop: 26 }}>
            <figure>
              <HorizonChart series={RESULTS} yMin={0.8} />
              <figcaption className="caption"><b>Figure 8.</b> Fraction of pixels identical to the real game, k frames
                after the context, using the real actions. The fine model is ahead up to 8 frames;
                at 32 frames (1.6 s) it drifts more than the coarse one.</figcaption>
            </figure>
            <div>
              <h3 style={{ marginTop: 0 }}>Play setting: two drawing steps</h3>
              <p>
                The final model plays with 2 drawing steps (context noise t = 0.04). With one step, every new part
                of the world that scrolls in is the model&apos;s average guess, and the average of a gap, a monster,
                a block and nothing looks like plain ground: after a few seconds the road is empty. Two steps keep
                the world as busy as the real game (Table 6). On an RTX 3050 that runs at 10.5 frames per second;
                the game itself runs at 20.
              </p>
              <p>
                The biggest change between the phases is jump: pressing it changed the coarse model&apos;s picture
                4.3 times as much as it changes the real game, and the final model&apos;s 1.14 times.
              </p>
            </div>
          </div>
          <h3>Drawing steps</h3>
          <div className="table-wrap">
            <table>
              <caption><b>Table 6.</b> Drawing steps at play time: the fine model in 20 s of free play against the real
                game under the same keys (2 clips), and its speed on an RTX 3050 (the game runs at 20 frames/s).</caption>
              <thead><tr><th>Steps</th><th className="num">Motes per picture (real game 5.3)</th><th>What the world looks like</th><th className="num">Frames/s, RTX 3050</th></tr></thead>
              <tbody>
                <tr><td>1</td><td className="num">0.25</td><td>an empty road after a few seconds</td><td className="num">15.2</td></tr>
                <tr><td><b>2 (used)</b></td><td className="num"><b>6.3</b></td><td>flowers, monsters and motes keep coming</td><td className="num"><b>10.5</b></td></tr>
                <tr><td>3</td><td className="num">4.1</td><td>busiest, but the floor broke up after 20 s</td><td className="num">7.9</td></tr>
                <tr><td>1 and 2, alternating</td><td className="num">0.25</td><td>as empty as 1 step</td><td className="num">not measured</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            The other ablations planned earlier (token size on a small pilot model, extra weight on characters,
            clean-prefix noise, context noise levels, action guidance) were not run: all the compute went to the
            one main run. Coarse versus fine in Table 5 is not a controlled test of token size, since the fine
            model also trained for longer.
          </p>
        </Reveal>

        {/* ------------------------------------------------------------------ related */}
        <Reveal as="section" id="related">
          <h2><span className="num">06</span>Related work</h2>
          <p>
            Learned world models date back to recurrent latent models trained on game frames <C n={1} />. Recent
            diffusion world models generate games such as DOOM in real time <C n={2} /> and model Atari and
            Counter-Strike with high visual fidelity <C n={3} />; foundation-scale models learn controllable
            environments from video <C n={4} /> or train on large gameplay corpora <C n={5} />. Token-based
            transformers offer an alternative route to sample-efficient world modelling <C n={6} />. We borrow
            per-frame noise from diffusion forcing <C n={7} />, transformer conditioning from DiT <C n={8} />, and
            the flow-matching objective <C n={9} /><C n={10} />, and focus on what is achievable with a deliberately
            small budget and a purpose-built environment.
          </p>
        </Reveal>

        <Reveal as="section" id="limitations">
          <h2><span className="num">07</span>Limitations</h2>
          <p>
            The final model drifts when it looks far ahead: 32 frames (1.6 s) ahead only 87.4% of pixels are
            right, which is beyond what fits in its memory, and with no memory past about 1.5 s scrolling back can show a
            different level. In free play with two drawing steps it draws heart pick-ups about half as often as the real
            game (0.14 against 0.29 per picture), and the score counter can drift. With two drawing steps it runs at about 10 frames per second on
            an RTX 3050, half the game&apos;s 20; one step is faster but empties the world. The environment is simple by design. No further training is
            planned: the last hourly tests had flattened.
          </p>
        </Reveal>

        <Reveal as="section" id="acknowledgements">
          <h2><span className="num">08</span>Acknowledgements</h2>
          <p>
            Built with PyTorch, tracked with Weights &amp; Biases and backed up on Hugging Face. The game, its art,
            its levels and the model are all original work.
          </p>
        </Reveal>

        <Reveal as="section" id="citation">
          <div className="bib-head">
            <h2 style={{ margin: 0 }}><span className="num">09</span>Citation</h2>
            <CopyButton text={BIBTEX} />
          </div>
          <pre className="bib">{BIBTEX}</pre>
        </Reveal>

        <Reveal as="section" id="references">
          <h2><span className="num">10</span>References</h2>
          <ol className="refs">
            {REFS.map(([who, title, where, url], i) => (
              <li key={i} id={`ref-${i + 1}`}><span>{who}. <a href={url} target="_blank" rel="noopener">{title}</a>. {where}.</span></li>
            ))}
          </ol>
        </Reveal>
      </main>
      <footer className="site">
        <div className="wrap">
          <span className="pixel-font">© 2026 Meloryn</span>
          <span>
            Code and weights released under the{" "}
            <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache License 2.0</a>
          </span>
        </div>
      </footer>
    </>
  );
}
