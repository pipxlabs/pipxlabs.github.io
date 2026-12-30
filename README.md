# pipxlabs.com

Astro site for PipxLabs SRL, in English and Spanish. Pushing to `main` deploys to GitHub Pages.

```sh
npm install
npm run dev      # localhost:4321
npm run build    # writes dist/
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/styles/tokens.css` | Design System v1.0 tokens. The only stylesheet where a hex value may appear |
| `src/styles/global.css` | Fonts, type scale, layout, buttons, chips, code evidence |
| `src/i18n/en.json`, `es.json` | All copy. Both files must have the same keys |
| `src/i18n/index.ts` | Languages and localised slugs |
| `src/views/` | One file per page: Home, About, Why |
| `src/components/Gate.astro` | The X of the wordmark as an opening and closing gate |
| `src/components/CodeMark.astro` | The same two brackets swapped, as a code tag |
| `src/components/ForwardMark.astro` | Both brackets pointing forward, for AI automation |
| `src/components/AutomationDemo.astro` | The invoice example, driven by `src/scripts/automation.ts` |
| `src/components/BuildFlow.astro` | The hero, driven by `src/scripts/flow.ts` |
| `src/components/AppShot.astro` | The example products shown in the hero and development section |
| `src/components/PipelineDemo.astro` | The pipeline security demo, driven by `src/scripts/demo.ts` |
| `src/scripts/line.ts` | The line that runs from the hero to the contact form |

## Pages

`/en/`, `/en/about/`, `/en/why-pipxlabs/`, `/es/`, `/es/nosotros/`, `/es/por-que-pipxlabs/`

## Adding Kiona

Display type falls back to Jost until the licensed file is here. Put the WOFF2 in `src/fonts/`, uncomment the `@font-face` block in `src/styles/global.css`, and check the headline line breaks in both languages.
