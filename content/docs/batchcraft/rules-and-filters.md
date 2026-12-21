---
title: Every rule and how filters work
description: What each of the eleven rename rules does, how rule chains run, and how to filter a rule to some files only.
section: Guides
order: 3
updated: 2026-12-21
---

## Rules run in a chain

Each rule receives the name produced by the rule above it. Add as many as you need, reorder them with the arrows, and disable one with its switch to compare results. The preview always shows the final name after the whole chain.

The extension is separate from the name. No rule can change it except **Change Extension**, so text rules, case changes and regex only ever touch the part before the final dot.

## The eleven rules

### Find & Replace

Match plain text, wildcards (`*`, `?`, `#`, `[a-z]`) or a full regular expression with `$1` capture groups. Choose case sensitivity and whether to replace the first match or all matches. Leave the replacement empty to delete the match.

### Add Text

Insert text as a prefix, a suffix, at an exact position (negative counts from the end), or before/after a piece of text. Prefixes and suffixes join directly, so add your own underscore or space.

### Numbering

Adds a sequence as a prefix, suffix, full replacement or inside a custom format such as `Photo_###`. Set the start, step and zero-padding. Numbers follow the current file-list order, so sort the list before numbering.

### Change Case

UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case or kebab-case. Title Case keeps deliberate mixed-case words such as iPhone and macOS.

### Remove Characters

Remove the first or last N characters, a range, digits, spaces, special characters, accents or emoji. Spaces can be deleted or replaced with dashes, underscores or periods. Positional removal has its own switch.

### Range

Select part of a name by position or by text, then move, copy, delete or keep it. Move and copy can target the start, the end, an exact position, or before/after another piece of text.

### Rearrange

Split a name on a divider you type, then rebuild it with `$1`, `$2` and so on. `Title - Artist` becomes `Artist - Title` with the order `$2 - $1`. Names without the divider are left alone.

### Rename from List

Paste one new name per line, or two columns with the current and new names. By order matches the list to the file list; by original name matches each row by name. Blank lines are ignored.

### Date Insertion

Insert the created date, modified date, today's date, or the photo's EXIF capture date. The format is free-form (`yyyy-MM-dd`, `yyyyMMdd_HHmmss`, `[yyyy-MM-dd]`). Missing EXIF dates can fall back to text you choose.

### Change Extension

Change every extension, replace only a matching one (`.jpeg` to `.jpg`), remove it, or make it lowercase or UPPERCASE. The file contents never change.

### EXIF Metadata

Rename photos from date taken, camera make or model, lens, ISO, aperture, shutter speed, focal length, dimensions, megapixels or GPS. Choose prefix, suffix or replace, and set a fallback for photos without the field.

## Filters: only the files you mean

Every rule can carry its own filter. Add a filter from the rule card, then combine conditions with **all** or **any**:

- Name contains
- Name does not contain
- Name matches a wildcard
- Name matches a regex
- Extension is `jpg, heic`
- Folder is a folder name
- Is a file

Filters evaluate the original name, before any rules run. A filtered rule simply skips files that do not match; the rest of the chain still applies.

## A useful example

For a mixed camera import:

1. **EXIF Metadata** — Date taken, prefix, fallback `undated`
2. **EXIF Metadata** — Camera model, suffix
3. **Numbering** — suffix, 3 digits
4. Filter rule 3 to **Extension is** `jpg, heic`

The result is `2026-03-26 Canon EOS R5 001.jpg` for each photo, while any PDFs in the folder are untouched.

## Tips

- Build a chain one rule at a time and turn rules off with their switch to see what each one does.
- Order matters. Clean the name first, then add dates and numbering.
- Filters look at the original name, so to match a file before it is renamed, filter on that original name.

## Next steps

Put this into practice with [Quick start: your first batch](/apps/batchcraft/docs/quick-start), or see [Undo and history](/apps/batchcraft/docs/undo-and-history) for reversing a batch.
