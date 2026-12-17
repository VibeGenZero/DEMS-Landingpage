# DEMS Landingpage

[Website](https://vibegenzero.github.io/DEMS-Landingpage/) · [DEMS](https://github.com/VibeGenZero/DEMS) · [Plugin skill](skills/dems-plugin/SKILL.md)

Static German landing page for DEMS. GitHub Pages serves `docs/` from `main`. All runtime assets are local. No build, external requests on page load or runtime dependencies.

## Preview and test

Run `python3 -m http.server 4173 --bind 127.0.0.1 --directory docs` and open http://127.0.0.1:4173/. Run `node --test tests/*.mjs` with Node 22+ and unzip available. Verify the intro on a fresh session, skipping, reduced motion, narrow navigation, gallery, zoom and clipboard on localhost or HTTPS.

## Install the Codex skill

In your project, run `npx skills@1.11.0 add VibeGenZero/DEMS-Landingpage --skill dems-plugin -a codex`. Alternatively unpack [the archive](docs/dems-plugin.zip) under your project's `.agents/skills/` and start a fresh session. The skill is for plugin authors. DEMS itself accepts .dems packages.

After editing the skill, regenerate the downloadable archive from the repository root and run the tests.

```sh
(cd skills && zip -Xq ../docs/dems-plugin.zip dems-plugin/SKILL.md dems-plugin/agents/openai.yaml)
node --test tests/*.mjs
```

## Assets

Screenshots show DEMS mock data and a local Studio example. DEMS logo and screenshots come from [DEMS](https://github.com/VibeGenZero/DEMS). The intro and wordmark derive from the supplied VibeGenZero video. The calendar illustration was generated for this site. Inter, Bootstrap Icons and DEMS notices are in [docs/assets](docs/assets/). Brand assets remain with their respective owners.
