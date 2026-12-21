---
title: Troubleshooting
description: Fixes for files that do not appear, previews that do not change, conflicts, extension surprises and permission prompts.
section: Troubleshooting
order: 6
updated: 2026-12-21
---

## No files appear when I add a folder

- Turn on **Subfolders** before adding the folder and add it again.
- Batchcraft shows files, not folders. An empty folder adds nothing.
- Hidden files are skipped. Use Finder's **Command-Shift-.** to check whether the files are hidden.
- Package contents such as an `.app` or `.photoslibrary` are not opened.

## The preview does not change

- Check the rule switch. A disabled rule is skipped.
- Check the rule's filter. A condition such as **Extension is** `jpg` excludes every other file.
- A find & replace only sees the name, not the extension. Searching for `jpg` will not match `photo.jpg`.
- If the rule uses an anchor or text that is not in the name, those files are left unchanged.
- An invalid regular expression shows an error on the rule and freezes the preview until it is fixed.

## The Rename button is disabled

It is disabled when there is nothing to change or when a conflict is unresolved. Look at the status bar:

- **No files yet** — add files first.
- **0 to rename** — the rules produce the same names as the originals.
- **Conflicts** — two files would get the same name, or a target already exists. Add numbering or adjust the rule.

## A conflict will not go away

- Two files may differ only by case or accent, which macOS treats as the same name on a case-insensitive volume.
- A file on disk may already have the target name but is not in the batch.
- A rule may be replacing a variable part with a constant, for example numbering with step 0.

Change the rule to produce a unique name, or remove the conflicting file from the list.

## The extension did not change

Only the **Change Extension** rule can change an extension. Case, find & replace and regex rules are deliberately kept away from it so a rename cannot break file associations.

## Permission denied

- Make sure the folder is not read-only.
- If macOS asks for access, approve it. Batchcraft only requests the folders you add.
- A file locked in Finder (**Get Info → Locked**) cannot be renamed until it is unlocked.
- Files on a disconnected network volume cannot be reached.

## macOS says it cannot verify the app

This build is not notarised. Open **System Settings → Privacy & Security**, click **Open Anyway** next to Batchcraft, and confirm. You only do this once. See [Install Batchcraft](/apps/batchcraft/docs/installation).

## Large folders feel slow

Preview updates are debounced, but metadata rules still read each file. Filter metadata rules to the extensions that need them, or split a very large folder into smaller batches. Text-only rules stay fast at thousands of files.

## Undo is missing

Undo only appears when there is an operation to reverse. If a file was moved or deleted after the rename, Batchcraft skips it and explains why. Open **History** to see the exact operation and try again.

## Still stuck?

Email [support@macnestt.com](mailto:support@macnestt.com) with your macOS version, Batchcraft version (Batchcraft → About), the rule chain you used and a screenshot of the preview. Do not send the files themselves.

## Next steps

Back to [Quick start: your first batch](/apps/batchcraft/docs/quick-start) or [Every rule and how filters work](/apps/batchcraft/docs/rules-and-filters).
