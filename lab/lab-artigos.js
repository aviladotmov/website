// =====================================================================
//  LAB — ARTIGOS
//  Arquivo gerado pelo Lab Editor (lab-editor.html). Prefira editar por lá.
//  Se editar à mão: mantenha o formato abaixo. Comentários dentro da
//  lista são apagados quando o editor salvar.
//
//  CAMPOS: slug, titulo, tipo, data ("AAAA-MM-DD"), ext, capa, resumo,
//          corpo (HTML — inclui os botões Download / Acessar)
//          ativo: false  → artigo oculto no site (continua no arquivo)
//          <template data-off>…</template> → trecho oculto no site
// =====================================================================

var LAB_DATA = { build: 12, salvo: "2026-11-21", editor: "0.5.0" };

var ARTIGOS = [

  {
    slug: "hiddendaw",
    titulo: "HiddenDAW",
    tipo: "Software",
    data: "2026-12-22",
    ext: "DAW",
    capa: "../media/lab/hiddendaw.jpg",
    resumo: "A music timeline with the software taken away. Just the tracks, a playhead and a black screen.",
    corpo: `
      <p>Most of an audio program is buttons. HiddenDAW hides all of them and leaves the part I like to look at: the clips, the waveforms and the playhead running through them. There's a real song inside, already cut, and you can edit it.</p>
      <div class="baixar" data-cta="link"><a href="/lab/HiddenDAW/" target="_blank" rel="noopener">Open HiddenDAW<svg class="dl" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></a></div>
      <h3>What it does</h3>
      <ul><li><strong>Plays</strong> — the board follows the playhead, and the mouse cursor hides while the song runs</li><li><strong>Moves like a canvas</strong> — zoom with the wheel, drag with the wheel button</li><li><strong>Edits</strong> — cut, join, move, trim, fade, change the volume and rename clips, with undo</li><li><strong>Exports video</strong> — the whole song as an MP4 with sound, up to 4K, wide, square or vertical. Or as a MOV with a transparent background, to lay over another video</li><li><strong>Takes your music</strong> — import your own stems, or an XML from Premiere or DaVinci Resolve</li><li><strong>Changes clothes</strong> — track styles, backgrounds, and a highlight on whatever is playing</li></ul>
      <h3>How to use</h3>
      <p>Best on a computer with a mouse. Press <code>Space</code> to play, <code>F</code> to see the whole song, <code>C</code> for the blade and <code>H</code> for every shortcut. The menu is hidden in the top left corner: move the mouse there and click the button that shows up.</p>
      <h3>Good to know</h3>
      <ul><li>Your edits and your files stay in your browser. To go back to my song, press <code>H</code> and click <em>Restore original song</em>.</li><li>Video export needs Chrome or Edge on a computer.</li><li>The transparent MOV is a large file, close to 1 GB for the whole song in Full HD. It is made for editing, not for posting.</li></ul>
    `
  },

  {
    slug: "jalapeno-studio",
    titulo: "Jalapeno Studio",
    tipo: "Software",
    data: "2026-12-22",
    ext: "DAW",
    capa: "../media/lab/jalapeno.jpg",
    resumo: "A recording studio in the browser. It looks like the software big studios use, and it actually records.",
    corpo: `
      <p>I needed a professional-looking multitrack session on screen without opening a real one. Jalapeno Studio started as that, a fictional audio workstation with a real song loaded, stem by stem. Then the buttons started working.</p>
      <div class="baixar" data-cta="link"><a href="/lab/jalapeno/" target="_blank" rel="noopener">Open Jalapeno Studio<svg class="dl" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></a></div>
      <h3>What works</h3>
      <ul><li><strong>The mix</strong> — faders, pan, mute, solo and EQ change what you hear, and the meters follow the audio</li><li><strong>The timeline</strong> — move, trim, split and duplicate clips, with undo</li><li><strong>The names</strong> — double-click a track, a clip or the session title to rename it</li><li><strong>Recording</strong> — from your microphone or audio interface, on any track, with a count-in</li><li><strong>Import</strong> — your own audio files, or an XML from Premiere or DaVinci Resolve</li><li><strong>Bounce</strong> — saves the mix as a WAV</li></ul>
      <h3>Good to know</h3>
      <ul><li>Your recordings and files stay in your browser. Nothing is uploaded.</li><li>Use headphones when you record.</li><li>The CPU and disk meters are just for show.</li></ul>
      <h3>How to use</h3>
      <p>Best on a computer. Press <code>Space</code> to play, <code>R</code> then <code>Space</code> to record, and <code>F1</code>, <code>F2</code>, <code>F3</code> to switch views.</p>
    `
  },

  {
    slug: "madboard",
    titulo: "MadBoard",
    tipo: "Software",
    data: "2026-12-21",
    ext: ".madb",
    capa: "../media/lab/madboard.jpg",
    resumo: "A cork board for references. Paste anything, pin it, tie it together with string.",
    corpo: `
      <p>MadBoard is the board I wanted for the moment an idea clicks and everything starts connecting. Paste images, GIFs, videos, links, colors and text, pin them to the cork and tie them together with red string.</p>
      <div class="baixar" data-cta="link"><a href="/lab/madboard" target="_blank" rel="noopener">Open MadBoard<svg class="dl" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></a></div>
      <h3>What it does</h3>
      <ul><li><strong>Ctrl+V anything</strong> — images, animated GIFs, videos, YouTube and Vimeo links, colors, text</li><li><strong>Pins, string, sticky notes</strong> and hand-drawn circles to mark what matters</li><li><strong>Lights</strong> — ceiling lamp, corner light, desk lamps or neutral</li><li><strong>Your files, on your computer</strong> — boards save as a single <code>.madb</code> file with all the media inside</li></ul>
      <h3>How to use</h3>
      <p>Runs in the browser, nothing to install. Drop files in, paste from anywhere, press <code>?</code> for the shortcuts.</p>
      <h3>Good to know</h3>
      <ul><li>Nothing is uploaded: your boards stay on your computer.</li><li>Works best in Google Chrome, which can save straight to the same file.</li><li>Some sites block GIF copying and you get a still frame. Dragging the GIF from the page usually keeps the animation.</li><li>It's still in development, so save your boards often.</li></ul>
    `
  },

  {
    slug: "gravittas",
    titulo: "Gravittas — 2D physics for After Effects",
    tipo: "Plugin",
    data: "2026-12-12",
    ext: ".zxp",
    capa: "../media/lab/gravittas.jpg",
    resumo: "Free 2D physics for After Effects. Objects fall and collide, and the result becomes Position and Rotation keyframes.",
    corpo: `
      <p>Click <strong>Read comp</strong>, mark layers as <strong>Fall</strong> or <strong>Fixed</strong>, set gravity and wind, preview it live in the panel and click <strong>Apply keyframes</strong> to turn the result into regular keyframes. One undo reverts everything.</p>
      <h3>What it handles</h3>
      <ul><li>Text layers collide using the real letter outlines</li><li>Images with transparency, precomps and masked layers collide using their visible shape</li><li>Animated Fixed layers push falling objects</li><li>Materials (Metal, Paper, Plastic), staggered starts and “start on hit”</li></ul>
      <h3>Install</h3>
      <ol><li>Close After Effects.</li><li>Open the <code>.zxp</code> with a ZXP installer, such as the free <a href="https://aescripts.com/learn/zxp-installer/" target="_blank" rel="noopener">ZXP/UXP Installer</a> by aescripts.</li><li>In After Effects: <em>Window → Extensions → Gravittas</em>.</li></ol>
      <h3>Good to know</h3>
      <ul><li>Made for After Effects 2026 and 2027, Windows and macOS.</li><li>Physics is 2D (X/Y); on 3D layers Z is kept.</li><li>A layer with a parent can't fall, but it can be Fixed.</li><li>Free to use, including in paid work. Selling, modifying or redistributing it is not allowed.</li><li>Physics by Planck.js (MIT).</li></ul>
      <div class="baixar" data-cta="download"><a href="https://github.com/aviladotmov/downloads-site/raw/main/plugins/gravittas_v0.18.0_b028.zxp" download target="_blank" rel="noopener"><svg class="dl" viewBox="0 0 24 24"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>Download .zxp</a><span>After Effects 2026+ • v0.18.0 • 116 KB • free</span></div>
    `
  },

  {
    slug: "varstroke",
    titulo: "VarStroke — variable width stroke for After Effects",
    tipo: "Plugin",
    data: "2026-11-28",
    ext: ".aex",
    capa: "../media/lab/varstroke.jpg",
    resumo: "Illustrator's Width Tool, but animated. Shape the thickness of a stroke right in the comp. Currently in beta.",
    corpo: `
      <p>VarStroke draws a stroke along a mask and lets you change its width at any point by dragging handles in the comp. It also has a calligraphic pen mode.</p>
      <h3>What it does</h3>
      <ul><li><strong>Width points</strong> — add, slide and resize them directly on the path, one at a time or as a group</li><li><strong>Uneven edges</strong> — pull just one side of the stroke when you need to</li><li><strong>Animation</strong> — every width point can be keyframed</li><li><strong>Finish</strong> — caps, joins, trim and taper</li></ul>
      <h3>Status</h3>
      <p>In beta with a small group of testers. The download will be posted here when it's ready.</p>
    `
  },

  {
    slug: "scale-composition",
    titulo: "Scale Composition — now with layer styles",
    tipo: "Script",
    data: "2026-11-21",
    ext: ".jsx",
    capa: "../media/lab/scale-composition.jpg",
    resumo: "Adobe's Scale Composition script, extended so strokes, shadows and glows from layer styles scale with the comp.",
    corpo: `
      <p>After Effects ships with a script that scales a whole comp — but layer styles don't follow. Scale a 1080p comp to 4K and every stroke, drop shadow and glow stays the same pixel size, so the design falls apart.</p>
      <p>This version does everything the original does (comp size, every layer, camera zoom) and also multiplies the pixel values of the layer styles by the same factor.</p>
      <h3>What gets adjusted</h3>
      <ul><li><strong>Stroke</strong> — Size</li><li><strong>Drop Shadow / Inner Shadow</strong> — Distance, Size</li><li><strong>Outer Glow / Inner Glow</strong> — Size</li><li><strong>Bevel and Emboss</strong> — Size, Soften</li><li><strong>Satin</strong> — Distance, Size</li><li><strong>Pattern Overlay</strong> — Scale, Offset</li></ul>
      <p>Keyframes are scaled too. Percentages (Spread, Choke, Opacity…) are left alone.</p>
      <h3>How to use</h3>
      <ol><li>Open the comp you want to scale.</li><li>In After Effects: <em>File → Scripts → Run Script File…</em> and pick <code>scale-composition.jsx</code>.</li><li>Choose a new scale factor, width or height and click <strong>Scale</strong>. Everything goes into a single undo.</li></ol>
      <p>To keep it as a dockable panel, copy the file into the <code>Scripts/ScriptUI Panels</code> folder of After Effects and open it from the <em>Window</em> menu.</p>
      <h3>Good to know</h3>
      <ul><li>Properties driven by expressions are skipped — the panel tells you how many.</li><li>If a value would go past the limit After Effects accepts (e.g. Stroke Size below 1 px), it stays at the limit.</li><li>Based on Adobe's native <em>Scale Composition.jsx</em>.</li></ul>
      <div class="baixar" data-cta="download"><a href="https://github.com/aviladotmov/downloads-site/raw/main/scripts/scale-composition.jsx" download target="_blank" rel="noopener"><svg class="dl" viewBox="0 0 24 24"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>Download .jsx</a><span>After Effects • v1.0.1 • 12 KB • free</span></div>
    `
  },

  {
    slug: "caption-to-mogrt-copia",
    titulo: "Captions ⇄ MOGRT — Premiere plugin (cópia)",
    tipo: "Plugin",
    data: "2026-11-21",
    ativo: false,
    ext: "UXP",
    capa: "",
    resumo: "Convert a caption track into Motion Graphics text layers (and back) without retyping a word.",
    corpo: `
      <p>Every social cut ends with someone asking to restyle the subtitles. This panel converts each caption into an editable MOGRT layer, keeping timing.</p>
      <div class="video"><iframe src="https://player.vimeo.com/video/1243748481" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>
      <h3>Requirements</h3>
      <p>Premiere Pro 2025 or newer. Install the <code>.ccx</code> by double-clicking it.</p>
      <div class="baixar" data-cta="download"><a href="#" download target="_blank" rel="noopener"><svg class="dl" viewBox="0 0 24 24"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>Download .ccx</a><span>Premiere 2025+ • beta</span></div>
    `
  },

  {
    slug: "film-grain-pack-copia",
    titulo: "Animov Studio",
    tipo: "Software",
    data: "2026-11-19",
    ext: ".animov",
    capa: "../media/lab/animov.jpg",
    capaVideo: "https://vimeo.com/1248240420/e4118c0759?share=copy",
    resumo: "Build the story before the edit: from storyboard to animatic, in your browser.",
    corpo: `
      <p>Animov Studio is where I build the story before the edit. It takes you from storyboard to animatic: put the frames in order, set the timing, record a guide voice-over and watch the film before producing it.</p>
      <div class="baixar" data-cta="link"><a href="/lab/anima/" target="_blank" rel="noopener">Open Animov Studio<svg class="dl" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></a></div>
      <h3>What it does</h3>
      <ul><li><strong>Storyboard</strong> — paste images and GIFs, keep several versions of each scene, or import a PDF, PowerPoint or Keynote</li><li><strong>Animatic</strong> — time the scenes on a timeline with audio, and record a guide voice-over while the film plays</li><li><strong>Script</strong> — paste it in and get one card per row</li><li><strong>Export</strong> — a storyboard PDF for approval, an MP4, or an XML to keep editing in Premiere or DaVinci</li></ul>
      <h3>Good to know</h3>
      <ul><li>Runs in the browser and works best in Google Chrome.</li><li>Nothing is uploaded: your files stay on your computer, and projects save as a single <code>.animov</code> file. Videos and files over 40 MB are linked, not copied into it.</li><li>It's in beta, so back up your files.</li></ul>
    `
  },

  {
    slug: "film-grain-pack",
    titulo: "Film Grain Pack — 12 scanned grains",
    tipo: "Preset",
    data: "2026-11-18",
    ativo: false,
    ext: ".mov",
    capa: "",
    resumo: "Twelve real 16mm and 35mm grain scans, loopable, ready to drop on top of any timeline in overlay mode.",
    corpo: `
      <p>I scanned these grains from leftover film stock while testing a look for a music video. They loop seamlessly and come in 4K ProRes 422.</p>
      <h3>What's inside</h3>
      <ul><li>6 × 16mm (fine, medium, heavy)</li><li>6 × 35mm (fine, medium, heavy)</li><li>Premiere and After Effects compatible</li></ul>
      <h3>How to use</h3>
      <p>Put the clip on the top track, set the blend mode to <code>Overlay</code> or <code>Soft Light</code> and lower opacity to taste.</p>
      <div class="baixar" data-cta="download"><a href="#" download target="_blank" rel="noopener"><svg class="dl" viewBox="0 0 24 24"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>Download pack</a><span>ProRes 422 • 1.2 GB</span></div>
    `
  },

  {
    slug: "braw-rec709-luts",
    titulo: "BMPCC4K Film → Rec.709 LUTs",
    tipo: "LUT",
    data: "2026-11-02",
    ativo: false,
    ext: ".cube",
    capa: "",
    resumo: "The conversion LUTs I use on every Pocket 4K job — a neutral one and two looks with gentle roll-off.",
    corpo: `
      <p>Three LUTs built for Blackmagic Film Gen 5. Use them as a starting point, not a finished grade.</p>
      <ul><li><strong>Neutral</strong> — clean technical conversion</li><li><strong>Soft</strong> — lower contrast, warmer highlights</li><li><strong>Punch</strong> — denser blacks for music videos</li></ul>
      <div class="baixar" data-cta="download"><a href="#" download target="_blank" rel="noopener"><svg class="dl" viewBox="0 0 24 24"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>Download .cube</a><span>3 LUTs • 33pt • 2 MB</span></div>
    `
  },

  {
    slug: "caption-to-mogrt",
    titulo: "Captions ⇄ MOGRT — Premiere plugin",
    tipo: "Plugin",
    data: "2026-10-21",
    ativo: false,
    ext: "UXP",
    capa: "",
    resumo: "Convert a caption track into Motion Graphics text layers (and back) without retyping a word.",
    corpo: `
      <p>Every social cut ends with someone asking to restyle the subtitles. This panel converts each caption into an editable MOGRT layer, keeping timing.</p>
      <div class="video"><iframe src="https://player.vimeo.com/video/1243748481" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>
      <h3>Requirements</h3>
      <p>Premiere Pro 2025 or newer. Install the <code>.ccx</code> by double-clicking it.</p>
      <div class="baixar" data-cta="download"><a href="#" download target="_blank" rel="noopener"><svg class="dl" viewBox="0 0 24 24"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>Download .ccx</a><span>Premiere 2025+ • beta</span></div>
    `
  },

  {
    slug: "how-i-name-my-files",
    titulo: "How I name and version my project files",
    tipo: "Note",
    data: "2026-10-10",
    ativo: false,
    ext: "Aa",
    capa: "",
    resumo: "No more final_final_v3. The tiny naming system I use for edits, scripts and tools.",
    corpo: `
      <p>A short note on the folder and naming structure I use across jobs — it saves me every time a client comes back six months later.</p>
      <h3>The rules</h3>
      <ol><li>Lowercase, no spaces, no dates in the name.</li><li>One &quot;live&quot; file with a fixed name.</li><li>Every delivered version archived with a number.</li></ol>
    `
  },

  {
    slug: "variable-stroke",
    titulo: "Variable Width Stroke for After Effects",
    tipo: "Tool",
    data: "2026-09-28",
    ativo: false,
    ext: ".jsx",
    capa: "",
    resumo: "Illustrator's Width Tool, but animated: control stroke thickness per point on any shape layer.",
    corpo: `
      <p>A ScriptUI panel that rebuilds a stroke as a filled shape and gives you a slider for every vertex.</p>
      <p>Still rough around the edges — feedback welcome.</p>
      <div class="baixar" data-cta="download"><a href="#" download target="_blank" rel="noopener"><svg class="dl" viewBox="0 0 24 24"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>Download .jsx</a><span>After Effects 2023+</span></div>
    `
  },

  {
    slug: "vhs-look-experiment",
    titulo: "Recreating a VHS camcorder look, honestly",
    tipo: "Experiment",
    data: "2026-09-12",
    ativo: false,
    ext: "VHS",
    capa: "",
    resumo: "Chroma bleed, head-switching noise and tape wobble — built from scratch, compared with a real tape.",
    corpo: `
      <p>Side-by-side tests between a real VHS-C transfer and a stack of effects in After Effects. Spoiler: the wobble is the hardest part.</p>
      <div class="video"><iframe src="https://player.vimeo.com/video/1243748481" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>
    `
  },

  {
    slug: "kinetic-type-template",
    titulo: "Kinetic Type — 20 text animations",
    tipo: "Template",
    data: "2026-08-30",
    ativo: false,
    ext: ".mogrt",
    capa: "",
    resumo: "Twenty text animations I keep reusing on ads, packed as editable MOGRTs.",
    corpo: `
      <p>Fonts, colors and timing are all exposed in the Essential Graphics panel.</p>
      <div class="baixar" data-cta="download"><a href="#" download target="_blank" rel="noopener"><svg class="dl" viewBox="0 0 24 24"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>Download .mogrt</a><span>20 files • Premiere 2024+</span></div>
    `
  },

  {
    slug: "gif-squeezer",
    titulo: "GIF Squeezer — color-safe compression",
    tipo: "Tool",
    data: "2026-08-14",
    ativo: false,
    ext: ".gif",
    capa: "",
    resumo: "A browser tool that shrinks GIFs to a target size without wrecking brand colors.",
    corpo: `
      <p>Runs 100% in your browser — nothing is uploaded. Lock the palette colors you can't lose and set the max file size.</p>
      <div class="baixar" data-cta="download"><a href="#" download target="_blank" rel="noopener"><svg class="dl" viewBox="0 0 24 24"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>Open tool</a><span>Web • free</span></div>
    `
  },

  {
    slug: "bounce-rig",
    titulo: "Bounce & Overshoot animation presets",
    tipo: "Preset",
    data: "2026-07-25",
    ativo: false,
    ext: ".ffx",
    capa: "",
    resumo: "Drop-on expressions for bounce, overshoot and elastic settles — with sliders instead of code.",
    corpo: `
      <h3>Como instalar</h3>
      <ol><li>Download the <code>.ffx</code> files.</li><li>In After Effects: <em>Animation → Apply Animation Preset…</em></li><li>Tweak the sliders in Effect Controls.</li></ol>
      <div class="baixar" data-cta="download"><a href="#" download target="_blank" rel="noopener"><svg class="dl" viewBox="0 0 24 24"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>Download .ffx</a><span>6 presets • 40 KB</span></div>
    `
  },

  {
    slug: "music-video-breakdown",
    titulo: "Breakdown: a no-budget music video in 3 days",
    tipo: "Note",
    data: "2026-07-03",
    ativo: false,
    ext: "▶",
    capa: "",
    resumo: "From raw BRAW to final color — what I'd do again and what I'd never repeat.",
    corpo: `
      <p>Shooting plan, edit decisions, and the compositing trick that saved the last scene.</p>
    `
  },

  {
    slug: "lipsync-rig-test",
    titulo: "2D lip sync from a transcript — first test",
    tipo: "Experiment",
    data: "2026-06-18",
    ativo: false,
    ext: "A·E·O",
    capa: "",
    resumo: "Twelve mouth poses, one rig, and a transcript turned into keyframes automatically.",
    corpo: `
      <p>Early test. Timing is 80% there; the remaining 20% is still done by hand.</p>
    `
  },

  {
    slug: "lower-thirds-pack",
    titulo: "Minimal lower thirds",
    tipo: "Template",
    data: "2026-05-29",
    ativo: false,
    ext: "L3",
    capa: "",
    resumo: "Clean name and title cards for interviews and doc-style edits.",
    corpo: `
      <p>Eight variations, all responsive to text length.</p>
      <div class="baixar" data-cta="download"><a href="#" download target="_blank" rel="noopener"><svg class="dl" viewBox="0 0 24 24"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>Download .mogrt</a><span>8 files</span></div>
    `
  }

];
