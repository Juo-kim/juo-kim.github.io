# Juo Kim — academic profile

Bilingual research profile, published at **https://juo-kim.github.io/**.

- English: `/docs/index.html`
- Korean: `/docs/ko/index.html`
- Shared styles and publication filters: `/docs/style.css`, `/docs/script.js`
- Link preview: `/docs/social-academic.png`

## Preview

```sh
python3 -m http.server 8000 --directory docs
```

Open http://localhost:8000/ and http://localhost:8000/ko/.
The website has no dependencies, build step, backend, cookies, or analytics.

## Update

Edit the English and Korean pages together. Preserve publication titles, author order, DOI links, and authorship roles. All 15 publications appear on initial load, with or without JavaScript. Research summaries, conference records, and publication filters can be expanded as needed. Search, topic, and authorship filters cover all entries. Direct links reveal their target even when a filter is active. When adding papers, update the overview counts and the `data-kind`, `data-first`, and `data-topic` attributes. Search-result counts are calculated automatically.

Citation count and h-index are dated OpenAlex snapshots, not live values. Refresh the values and displayed check date together. Preprints are explicitly labeled and are separate from journal article counts.

The repository publishes `main` → `/docs` through GitHub Pages. Pushing changes to `main` updates the public website. No custom domain is configured.

## Content and design

Research records originate from the supplied public portfolio. The layout places the researcher's name, affiliation, and academic links beside a short introduction and complete publication list. Research areas, education, honors, and patents follow. The typography, white background, and restrained link color keep the focus on academic content.

The site at https://jhsong-code.github.io/ informed the clarity of research presentation and authorship filtering; its code, photography, and paper figures are not used. Original files in Downloads are unchanged.

## Honors and certificates

The official IPESK badge is extracted unchanged from the researcher's certification PDF. Original certificates for IPESK (7 September 2026), the KSME Outstanding Paper Award (7 May 2026), and the KRISS team award (28 August 2023) are available under `/docs/assets/honors/`. The honors section shows all three previews with links to the original PDFs. These are authentic source documents, not generated artwork. Keep dates and the distinction between certification, individual paper recognition, and team recognition when updating.
