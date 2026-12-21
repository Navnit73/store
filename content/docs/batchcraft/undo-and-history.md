---
title: Undo and history
description: How Batchcraft records every rename, how to undo one, and what to do when a file has moved since.
section: Guides
order: 5
updated: 2026-12-21
---

## Undo the last rename

Press **Command-Shift-Z**, or click **Undo** in the toolbar. Batchcraft reverses the whole operation, not one file at a time.

If the batch was interrupted, the same undo covers everything that was renamed before the interruption.

## Open History

Click **History** at the bottom of the sidebar. History lists the last 100 operations, newest first, with:

- the number of files
- the date and time
- the preset used, if any
- whether the operation was already undone
- an **Undo** button for each entry

You can undo an older operation even if newer renames happened since. Batchcraft checks each file before moving it back.

## Export the record

Click **Export CSV** in History to save a row per file with the date, source, preset, old path and new path. Use it as an audit trail or to reverse a rename outside the app.

## When undo cannot run

Undo needs the renamed file to still be where Batchcraft left it. It skips a file and reports the reason when:

- the file was moved to another folder
- the file was deleted
- another file now occupies the original name
- the volume is no longer connected

The rest of the operation still runs; only the affected file is skipped.

## The journal

Before a batch starts, Batchcraft writes a small journal describing the planned moves. The rename happens in two phases using temporary names, which is what makes swaps and case-only renames safe. If the app crashes mid-batch, the next launch detects the journal and restores what it can.

## What is never overwritten

If a target name already exists on disk, Batchcraft stops at that file instead of replacing it. Fix the conflict in the preview, then run the batch again.

## A safe habit

Preview first, rename second, undo if needed. Keep a backup of irreplaceable folders before a large metadata rename, just as you would before any batch operation.

## Next steps

Back to [Quick start: your first batch](/apps/batchcraft/docs/quick-start), or see [Troubleshooting](/apps/batchcraft/docs/troubleshooting) if Undo does not appear.
