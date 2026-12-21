---
title: "Quick start: your first batch"
description: Add files, build a rule, check the preview and rename your first batch safely.
section: Getting started
order: 2
updated: 2026-12-21
---

## 1. Add files

Drag files or a folder onto the window, or click **Add Files** / **Add Folder**. Turn on **Subfolders** before adding a folder to include nested files.

Batchcraft groups files by folder and shows the original name next to the new one.

## 2. Add a rule

Click **Add Rule** and pick a rule type. For a first batch, **Find & Replace** is the easiest:

- Find: `IMG_`
- Replace with: `Holiday_`

The preview updates as you type.

## 3. Stack more rules if you need them

Rules run from top to bottom. A common chain is:

1. **Find & Replace** to clean the original name
2. **Date Insertion** to add the capture or modified date
3. **Numbering** to add a three-digit sequence

Use the up and down arrows on a rule card to change the order, or the switch to turn a rule off without deleting it.

## 4. Check the preview

- Green rows will be renamed.
- Muted rows are unchanged.
- Orange rows conflict with another file or an existing name.

If a row is orange, change the rule or add a numbering suffix. Batchcraft will not rename while a conflict is unresolved.

## 5. Rename

Click **Rename** (or press **Command-R**). The batch runs in one pass and the file list updates to the new names.

## 6. Undo if you need to

Press **Command-Shift-Z** to undo the last rename, or open **History** from the sidebar to undo any of the last 100 operations.

## Templates and presets

The sidebar lists built-in templates such as **Prefix with modified date**, **Sequence numbers** and **Photos: EXIF date + sequence**. Click one to load its rules.

To keep your own chain, choose **Presets → Save Preset…**. Saved presets appear in the same menu and can be reused on any batch.

## Keyboard shortcuts

| Action | Shortcut |
|---|---|
| Add files | Command-O |
| Add folder | Command-Shift-O |
| Rename | Command-R |
| Undo last rename | Command-Shift-Z |

## Tips

- Practise on a copy of a few files before a large batch.
- Add rules one at a time and watch the preview after each, so you know which rule changed what.
- If a row turns orange, check the status bar at the bottom before changing rules.

## Next steps

See [Every rule and how filters work](/apps/batchcraft/docs/rules-and-filters), then [Rename photos by EXIF date](/apps/batchcraft/docs/rename-photos-by-exif). If something looks off, read [Troubleshooting](/apps/batchcraft/docs/troubleshooting).
