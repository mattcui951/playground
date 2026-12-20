---
name: marp-deck
description: Write a slide deck as a Marp Markdown file that the Marp for VS Code extension can preview and export to PowerPoint (.pptx) or PDF. Use when the user wants slides to send or present outside VS Code - a status update, design review, demo deck, or training - rather than Demo Time slides inside VS Code.
argument-hint: "Topic, audience and length, e.g. '10-minute design review of the new booking flow for the team'"
---

# Marp slide deck

## Step 1: agree the outline first

Ask (or infer from the request) audience, length in minutes, and the one thing the audience should remember. Propose an outline of slide titles (about 1 slide per minute) and wait for the user's OK before writing slides.

## Step 2: write one file

Create `slides/<short-name>.md` (or the path the user names):

```markdown
---
marp: true
theme: default
paginate: true
size: 16:9
header: '<deck title>'
footer: '<team or date>'
---

<!-- _class: lead -->
# Deck title
Subtitle - presenter - date

---

## Slide title that states the point
- 3 to 5 bullets, under 10 words each
- Numbers and names, not adjectives

<!-- Speaker notes go in HTML comments like this one. -->
```

Rules:
- Each slide's title is a full sentence that states the takeaway ("Batch insert cut load time from 40 s to 6 s"), not a label ("Performance").
- Code on slides: at most ~12 lines, only the lines that matter.
- Two columns: use a small `<style>` block in the front matter with a `.columns` grid class, then wrap content in `<div class="columns">`.
- Diagrams: Marp does not render Mermaid. Draw simple flows as a table or bullets, or reference an image (`![w:800](images/flow.png)`) that the user exports from a diagram tool.
- Put details the presenter needs in speaker notes, not on the slide.
- No company logos or confidential data unless the user provides them.

## Step 3: tell the user how to export

In VS Code with the **Marp for VS Code** extension: open the file, use the preview button, then the Marp icon → **Export Slide Deck…** → choose `.pptx` or `.pdf`. Export uses an installed Chrome or Edge.
