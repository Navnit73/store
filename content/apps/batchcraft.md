---
name: Batchcraft
tagline: The Mac bulk file renamer with live preview and undo.
description: Batchcraft is a native macOS bulk file renamer. Stack rename rules, filter them to the exact files you mean, preview every new name, and rename with one click. Every operation can be undone. Pay once, no subscription.
category: Utilities
icon: /apps/batchcraft/icon.webp
ogImage: /og/batchcraft.jpg
version: "0.2.1"
requirements: macOS 14 Sonoma or later
architectures: [Apple silicon, Intel]
size: 1.9 MB
released: 2026-11-28
updated: 2026-12-21
featured: false
order: 3
status: available

pricing:
  type: one-time
  note: One-time payment · macOS
  perks:
    - All 11 rule types, no limits
    - Live preview and per-rule filters
    - Undo and CSV history
    - No account, no subscription
  # Must mirror the fixed price on the Batchcraft product in Dodo Payments.
  prices:
    US: { currency: USD, amount: 7.99, text: "$7.99" }

checkout:
  # Live-mode Dodo product ID.
  productId: pdt_0NsvRI8VYehdMzO1FRV8e
  # Dodo uses a separate product in test mode. Replace this with the test-mode ID before testing checkout locally.
  testProductId: pdt_0NsvRI8VYehdMzO1FRV8e

highlights:
  - Preview every new name before anything changes
  - Eleven rule types, from find & replace to EXIF dates
  - Filter each rule to only the files you mean
  - Never overwrites a file, and any rename can be undone
  - Native, universal and fully offline

features:
  - title: Live preview
    icon: eye
    body: Original and new names sit side by side. Every keystroke updates the preview, so you see the final result before a single file moves.
  - title: Eleven rename rules
    icon: list
    body: Find & replace, add text, numbering, case, remove characters, range, rearrange, rename from list, dates, extensions and EXIF. Stack them in any order.
  - title: Per-rule filters
    icon: sliders-horizontal
    body: Aim a rule at some files only. Combine name, wildcard, regex, extension, folder and is-file conditions with all or any.
  - title: EXIF naming for photos
    icon: camera
    body: Rename by capture date, camera, lens, ISO, aperture, shutter speed, focal length, dimensions or GPS. Photos without the field fall back to text you choose.
  - title: Safe by design
    icon: shield-check
    body: Conflicts are flagged before you rename, existing files are never overwritten, and a two-phase engine keeps swaps and case-only renames safe.
  - title: Undo and history
    icon: undo-2
    body: Undo the last rename, or any of the last 100, from History. Export the full record of what moved where as CSV.

screenshots:
  - src: /apps/batchcraft/preview-light.webp
    alt: Batchcraft renaming eight photos with a live preview in the light theme
    width: 1600
    height: 1058
  - src: /apps/batchcraft/preview-dark.webp
    alt: Batchcraft dark theme showing original and new filenames side by side
    width: 1600
    height: 1058
  - src: /apps/batchcraft/history.webp
    alt: Batchcraft history window with undo and CSV export
    width: 1320
    height: 1000

faqs:
  - q: What is Batchcraft?
    a: Batchcraft is a native macOS app for renaming many files at once. You build a chain of rename rules, filter them to the files you mean, preview every new name, then rename in one click. Every operation can be undone.
  - q: Is Batchcraft a subscription?
    a: No. It is a one-time purchase. There is no subscription, no account and no upsell.
  - q: Does Batchcraft work on Apple silicon and Intel Macs?
    a: Yes. Batchcraft is a universal app for Apple silicon and Intel Macs running macOS 14 Sonoma or later.
  - q: Can I undo a batch rename?
    a: Yes. Undo the last operation from the toolbar or with Command-Shift-Z, or open History to undo any of the last 100 operations. History can be exported as CSV.
  - q: Does Batchcraft ever overwrite a file?
    a: No. If a new name already exists, Batchcraft stops and flags the conflict instead of replacing the file. Duplicate names inside the batch are flagged before you rename.
  - q: Can I rename photos by date taken?
    a: Yes. The EXIF rule can use Date taken, the camera, lens, ISO, aperture, shutter, focal length, dimensions, megapixels or GPS. It works with JPEG, HEIC, TIFF, PNG and common RAW formats.
  - q: Does Batchcraft rename folders?
    a: Not in this version. Batchcraft 0.2 renames files. Folder renaming, audio and video tags, watched folders and Finder integration are not included yet.
  - q: Can I use regular expressions?
    a: Yes. Find & replace supports plain text, wildcards and full regular expressions with capture groups, case sensitivity and first-or-all matching.
  - q: Can I rename files from a spreadsheet?
    a: Yes. Paste one new name per line, or paste two columns with the current and new names. Batchcraft matches them by order or by the original filename.
  - q: Does Batchcraft upload my files?
    a: No. Everything happens on your Mac. There is no account, no telemetry and no upload. The app works offline.
  - q: Is there a free trial?
    a: There is no separate trial download. Batchcraft is a one-time purchase and is covered by our refund policy.

seo:
  title: "Batchcraft: Bulk File Renamer for Mac"
  description: Rename hundreds of Mac files with live preview, per-rule filters, EXIF naming and undo. Native, offline, one-time purchase. No subscription.
  keywords:
    [
      Batchcraft,
      bulk file renamer mac,
      batch rename files mac,
      rename multiple files mac,
      mac file renamer,
      file renamer for mac,
      exif renamer mac,
      regex rename mac,
      rename photos by date mac,
      batch renamer one-time purchase,
    ]
---

## A bulk file renamer for Mac that shows its work

Renaming 800 photos, a folder of invoices or a client export one file at a time is slow, and it is easy to get wrong. **Batchcraft** is a native macOS bulk file renamer: add the files, build a short chain of rules, and watch every new name update as you type. Nothing changes on disk until you press **Rename**.

It is built for people who rename in batches: photographers, designers, developers, video editors, archivists and anyone who has typed `final_final_v3` into Finder and given up.

## Rename a whole folder in one pass

Drag in files or a folder, turn on **Subfolders** if you need nested files, then stack as many rules as the job needs. Rules run from top to bottom, so you can clean a name, add a date, append a sequence and normalise the extension in a single pass.

The extension is protected throughout. Only the **Change Extension** rule can alter it, so a case change or find & replace can never turn `photo.jpg` into `photo.JPG` by accident.

## Eleven rules you can combine

| Rule | What it does |
|---|---|
| Find & replace | Plain text, wildcards or regular expressions with `$1` capture groups |
| Add text | Prefix, suffix, exact position, or before/after a piece of text |
| Numbering | Start, step, zero-padding, prefix, suffix or a format like `Photo_###` |
| Change case | UPPERCASE, lowercase, Title, Sentence, camelCase, snake_case, kebab-case |
| Remove characters | First or last N, a range, digits, spaces, symbols, accents or emoji |
| Range | Move, copy, delete or keep part of a name, by position or by text |
| Rearrange | Split on a divider and rebuild the parts in any order |
| Rename from list | Paste names from Excel, Numbers or Google Sheets, by order or by original name |
| Date insertion | Created, modified, today or the photo's EXIF capture date |
| Change extension | Change, replace, remove, lowercase or uppercase |
| EXIF metadata | Date taken, camera, lens, ISO, aperture, shutter, focal length, dimensions, GPS |

## Only touch the files you mean

A rule can carry its own filter, so one chain can treat photos and PDFs differently. Combine conditions with **all** or **any**:

- name contains or does not contain
- name matches a wildcard or regular expression
- extension is `jpg, heic`
- folder is a specific folder
- is a file

Everything that does not match is left exactly as it was.

## See every name before you commit

The preview is always on. Changed rows turn green, unchanged rows stay muted, and conflicts turn orange. Batchcraft checks duplicates inside the batch and names that already exist on disk. If a target is taken, it stops rather than overwriting.

Swaps and case-only renames are handled with temporary names, so `A → B` and `B → A` can happen in the same batch without losing a file.

## Undo is part of the workflow

Every operation is written to History. Undo the last rename with **Command-Shift-Z**, or open **History** to undo any of the last 100 operations. Each entry records what moved where, and the list exports to CSV when you need an audit trail.

If a batch is interrupted, a journal lets Batchcraft recover what was already renamed instead of leaving a half-finished folder.

## Rename photos by capture date

File dates lie. Copying a photo, importing it or restoring a backup can reset the created and modified dates, while the camera's **Date taken** stays with the image.

Batchcraft reads EXIF with Apple's own image framework. Rename a shoot by date, add the camera or lens, then finish with a three-digit sequence. Photos missing the field fall back to text you choose, and non-image files in the same batch are left alone.

Read the step-by-step guide: [rename photos by date on Mac](/blog/rename-photos-by-date-mac).

## Built for macOS, not a web wrapper

Batchcraft is native SwiftUI, not Electron. It launches quickly, uses little memory and follows the system's light and dark appearance. The app is universal for Apple silicon and Intel Macs, works fully offline, and has no account or telemetry.

## Batchcraft vs Finder, Terminal and other renamers

Finder's batch rename covers three modes: replace text, add text, and name with a number or date. It has no regex, no metadata, no per-rule filters and no history. Terminal is more powerful but has no preview and no undo.

Batchcraft sits in the middle: visual rules, a real preview, and a safety net. For a full comparison, read [the best bulk file renamer for Mac](/blog/best-bulk-file-renamer-mac) or [how to batch rename files on Mac](/blog/how-to-batch-rename-files-mac).

## Pay once, keep it

Batchcraft costs **$7.99 once**. There is no subscription, no account and no feature held back for an upgrade. The download is a universal DMG for macOS 14 or later.

## What Batchcraft does not do yet

Batchcraft 0.2 renames files. It does **not** rename folders, read audio or video tags, watch folders, or add a Finder Quick Action. Those are on the roadmap, not in this build. If you need them today, wait or use a different tool.

## Learn the app in ten minutes

- [Install Batchcraft](/apps/batchcraft/docs/installation)
- [Quick start: your first batch](/apps/batchcraft/docs/quick-start)
- [Every rule and how filters work](/apps/batchcraft/docs/rules-and-filters)
- [Rename photos from EXIF](/apps/batchcraft/docs/rename-photos-by-exif)
- [Undo and history](/apps/batchcraft/docs/undo-and-history)
- [Troubleshooting](/apps/batchcraft/docs/troubleshooting)

## Who it's for, and who it's not for

**A good fit if** you rename files in batches and want to see the result first: photo shoots, invoices, exports, downloads, or any folder where names follow a pattern.

**Probably not for you if** you need to rename folders, edit audio or video tags, or watch a folder and rename automatically. Those are not in Batchcraft 0.2. For a handful of files, Finder's built-in rename is enough.

## Before your first big batch

- Start with a copy of a few files to learn how the rules stack. Rules run from top to bottom.
- Watch the preview colours: green rows will change, muted rows will not, orange rows have a conflict to fix.
- If a result is not what you wanted, press **Command-Shift-Z** or open **History** to undo.

Batchcraft is sold directly rather than through the App Store, so macOS asks you to confirm the first launch with **Open Anyway**. The [installation guide](/apps/batchcraft/docs/installation) and [troubleshooting guide](/apps/batchcraft/docs/troubleshooting) cover it.
