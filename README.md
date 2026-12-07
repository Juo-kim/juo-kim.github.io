# Juo Kim — research portfolio

Bilingual academic portfolio, published at **https://juo-kim.github.io/**.

- English: `/docs/index.html`
- Korean: `/docs/ko/index.html`
- Shared styles and publication filters: `/docs/style.css`, `/docs/script.js`
- Original conceptual artwork: `/docs/lattice.svg`

## Preview

```sh
python3 -m http.server 8000 --directory docs
```

Open http://localhost:8000/ and http://localhost:8000/ko/.
This site has no dependencies, build step, backend, cookies, or analytics.

## Update

Edit the English and Korean pages together. Preserve publication titles, author order, DOI links, and authorship roles. The publication list works without JavaScript; JavaScript adds search, topic and authorship filters. When adding papers, update the overview counts and `data-kind`, `data-first`, and `data-topic` attributes. Search-result counts are calculated automatically.

Citation count and h-index are dated OpenAlex snapshots, not live values. Refresh the values and displayed check date together. Preprints are explicitly labeled and are separate from journal article counts.

The repository publishes `main` → `/docs` through GitHub Pages. Pushing changes to `main` updates the public website. No custom domain is configured.

## Content and design

Research records originate from the supplied public portfolio. The design preserves its bilingual presentation and teal atomistic illustration, with an original editorial layout, question–approach–finding research summaries, and searchable publications. The site at https://jhsong-code.github.io/ informed the clarity of research presentation and authorship filtering; its code, photography, and paper figures are not used.

The diagrams are conceptual illustrations, not simulation results or reproduced publication figures. Citation metrics link to their source. Original files in Downloads are unchanged.
