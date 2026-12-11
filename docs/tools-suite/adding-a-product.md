---
title: Adding a Product or Tool
---

# Adding a New RuSecure Product or Tool

This portal uses **MkDocs Material** with top-level navigation tabs so multiple
**RuSecure** tools and product builds can live side-by-side cleanly.

## 1. Create the Product Folder

Create a new directory under `docs-site/docs/` for your product or tool, for example:

```text
docs-site/docs/my-new-tool/
├── index.md          # Product overview & quickstart
├── installation.md   # Setup & requirements
└── usage.md          # Commands, flags, examples
```

## 2. Register It in `mkdocs.yml`

Add a new section under `nav:` in `docs-site/mkdocs.yml`:

```yaml
nav:
  - Home: index.md
  - DetectOps-OS:
    ...
  - My New Tool:
    - Overview: my-new-tool/index.md
    - Installation: my-new-tool/installation.md
    - Usage: my-new-tool/usage.md
```

## 3. Add a Card on the Home Page

In `docs-site/docs/index.md`, copy one of the `.product-card` blocks inside
`<div class="product-grid">` and update the tag, status badge, title,
description, and `href`:

```html
<div class="product-card">
  <div>
    <div class="product-card__top">
      <span class="product-card__tag">Tool · Category</span>
      <span class="status-badge status-badge--live">Live</span>
    </div>
    <h3>My New Tool</h3>
    <p>Short one-sentence description of what the tool does.</p>
  </div>
  <div class="product-card__meta">Open Docs →</div>
  <a class="stretched-link" href="my-new-tool/"></a>
</div>
```

## 4. Preview Locally

```bash
cd docs-site
mkdocs serve
```

Then open <http://127.0.0.1:8000/> to verify navigation, search indexing, and
card layout.
