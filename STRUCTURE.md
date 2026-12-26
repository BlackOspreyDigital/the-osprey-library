# The Osprey Library

## Local workflow

Use Node 22.12+ and npm ci. Run npm run dev to preview.
Run npm run astro -- build to generate the Cloudflare build when no Mermaid browser install is needed. The existing npm run build installs Chromium first.

## Rolling content plan

1. Maintain the shared destinations, source links and captures in src/data.ts. The search page filters titles, summaries, categories and references locally. Ctrl/Cmd + K opens it.
2. Add a Spectra walkthrough to the front of captures in src/data.ts. Use a screenshot in public/images and add the hosted HTTPS video when ready. Set prototype to false for current footage. The gallery labels prototype entries automatically. The hero skips entries without media. Keep spoken instructions available in text.
3. Add terrain, lighting and gameplay captures as they become available. Verify video playback, seeking and mobile framing on the preview before release.
4. Copy src/content/journal/example.md to a new filename per article. Use draft: false only when ready. Dates sort entries and do not schedule publishing. The newest four published entries appear on the homepage. Optional reference values such as SPC-001 must be unique. Keep private notes outside a public repository.
5. Review original posts under legacy/content/crescendo individually and change their redirects in astro.config.mjs when replacements exist.

## Before launching

Verify release links, community invites, redirects on Cloudflare and the SDK documentation. Check the homepage on mobile and desktop with both stills and videos. Only deploy from the intended production branch.

## Showcase project handoff

Keep capture masters outside the website. For the hero, add a 16:9 poster and an HTTPS video URL to the same capture. Check the first frame and native controls on mobile. Use a descriptive title and alt text. The first item opens by default. The controls pause outgoing clips.

The rendering page and homepage share src/components/Materials.astro. Use this component for still comparisons. Technology articles live in topics in src/data.ts and use the guide filename as the route key.
