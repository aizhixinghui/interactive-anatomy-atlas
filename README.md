# Atlas Anatomicus

**English** | [简体中文](./README.zh-CN.md)

An interactive human anatomy reference atlas built with [`@ebi-gene-expression-group/anatomogram`](https://www.npmjs.com/package/@ebi-gene-expression-group/anatomogram) and the [UBERON](https://obophenotype.github.io/uberon/) anatomy ontology. Compiled at build time into a single self-contained `index.html` that opens offline with **zero `fetch` requests**.

## Key Features

- **Three Embedded Anatomical Plates**: Directly inlines SVGO-optimized `homo_sapiens.male.svg` (82 ontology regions), `homo_sapiens.female.svg` (83 ontology regions), and `homo_sapiens.brain.svg` (28 ontology regions). Preserves every UBERON/CL identifier (`cleanupIds: false`), strips `visibility="hidden"`, and applies warm archival default fill and stroke styles before interactive styling.
- **13 Classical Body Systems**: Filter and tint structures across Nervous, Cardiovascular, Hematologic, Respiratory, Digestive, Urinary, Endocrine, Lymphatic/Immune, Skeletal, Muscular, Integumentary/Adipose, Sensory, and Reproductive systems.
- **Detailed Four-Plane Brain View**: Organizes 28 neuroanatomical structures into 6 subdivisions (Cortical Lobes, Limbic System, Basal Ganglia, Diencephalon/Endocrine, Brainstem & Cerebellum, Meninges & Ventricles) with quick-focus navigation for Ventral, Axial, Midsagittal, and Lateral planes plus non-overlapping leader-line callouts.
- **In-Depth Muscular System Reference**: Interactive 4-region skeletal muscle atlas (Head & Neck, Trunk & Core, Upper Limb, Lower Limb) with origin, insertion, innervation, and action cards; Type I / IIa / IIx fiber classification; 3-tissue comparison matrix (Skeletal / Cardiac / Smooth); visceral smooth-muscle pharmacology; and diaphragm T8/T10/T12 hiatus reference.
- **Four-Tab Medical Reference Inspector**: Covers all unique ontology entries across Male, Female, and Brain plates with **Overview** (summary, topography, biometrics, Brodmann/tract/neurotransmitter profiles), **Physiology & Pathways** (blood supply, innervation, histology, cross-plate navigation), **Clinical Correlations**, and **Self-Quiz** (14 clinical vignettes + click-to-locate challenges).
- **Physical Tactile Audio Feedback**: Real-time Web Audio API synthesis for subtle hover ticks, selection clicks, tab turns, and plate transitions, with one-click mute.

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `/` | Focus structure search input |
| `C` | Toggle system watercolor tint / monochrome etching mode |
| `L` | Toggle SVG leader-line anatomical labels |
| `0` | Reset zoom and pan |
| `M` | Toggle sound mute |
| `Esc` | Exit locate quiz or blur search |

## Project Structure

```text
interactive-anatomy-atlas/
├── build.js                        # SVGO optimization, ontology ID verification & single-file HTML bundler
├── index.html                      # Build artifact: self-contained single-file app (zero fetch requests)
├── package.json                    # Dependencies and build script
├── README.md                       # English documentation (default)
├── README.zh-CN.md                 # Simplified Chinese documentation
└── src/
    ├── styles.css                  # Warm archival medical-reference design system & SVG state styles
    ├── app.js                      # SVG initialization, z-order sorting, pan/zoom, search & quiz engine
    ├── audio/
    │   └── tactile-audio.js        # Web Audio API tactile sound synthesizer
    └── data/
        ├── anatomy-brain.js        # 28 brain plate structures
        ├── brain-neuro-meta.js     # 6 neuroanatomical subdivisions, Brodmann areas, tracts & transmitters
        ├── anatomy-male-viscera.js # Whole-body visceral structures
        ├── anatomy-male-systems.js # Whole-body systemic structures
        ├── anatomy-female.js       # Female-specific reproductive structures & bone tissue mapping
        ├── muscular-meta.js        # Regional skeletal muscle atlas, fiber types, smooth muscle & diaphragm tables
        └── quiz-bank.js            # 14 clinical vignettes & per-plate locate challenge pools
```

## Quick Start

### Use Directly

`index.html` is completely self-contained. Open it directly in any modern browser or host it on any static web server (Nginx, GitHub Pages, OSS, etc.).

### Local Development & Rebuild

```bash
npm install
npm run build
```

Running `npm run build` optimizes the EBI anatomogram SVGs from `node_modules/@ebi-gene-expression-group/anatomogram`, verifies ontology ID preservation, and regenerates `index.html`.

## Credits & Data Sources

- Anatomical vector illustrations (`homo_sapiens.male.svg`, `homo_sapiens.female.svg`, `homo_sapiens.brain.svg`) are adapted from [EMBL-EBI Gene Expression Group Anatomogram](https://www.npmjs.com/package/@ebi-gene-expression-group/anatomogram) (`@ebi-gene-expression-group/anatomogram`), distributed under the [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) license. Modifications made: SVGO optimization (`cleanupIds: false`), inline embedding, and interactive CSS/JavaScript styling.
- Ontology identifiers follow [UBERON](https://obophenotype.github.io/uberon/) and [Cell Ontology (CL)](https://obophenotype.github.io/cell-ontology/).

## License

- Project source code and original reference text are released under the [MIT License](./LICENSE).
- Embedded anatomical SVG illustrations remain licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) by the EMBL-EBI Gene Expression Group (source package code is licensed under Apache License 2.0).

