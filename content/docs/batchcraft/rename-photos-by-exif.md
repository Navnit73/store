---
title: Rename photos by EXIF date
description: Use the camera's capture date, camera and lens to name a whole shoot, with a sequence and a fallback for missing metadata.
section: Guides
order: 4
updated: 2026-12-21
---

## Why not use the file date?

The created and modified dates belong to the file, not the photo. Copying a shoot, importing it into a new library or restoring a backup can reset them. The camera writes **Date taken** into the image itself, and that value travels with the file.

Batchcraft reads EXIF through Apple's image framework. It works with JPEG, HEIC, TIFF, PNG and common RAW formats including DNG, CR2, CR3, NEF, ARW, RAF, ORF and RW2.

## Rename a shoot in five steps

1. Drag the folder of photos into Batchcraft. Turn on **Subfolders** first if the shoot is split into dated folders.
2. Add an **EXIF Metadata** rule. Set the field to **Date taken**, position to **Prefix**, and format to `yyyy-MM-dd`.
3. Add a second **EXIF Metadata** rule if you want the camera or lens in the name. Use **Camera model**, position **Suffix**.
4. Add a **Numbering** rule with position **Suffix** and three digits. Sort the file list by name or date first, because numbering follows the current order.
5. Check the preview. Every row should show the date, the camera and a sequence. Click **Rename**.

A result looks like:

`2026-03-26 Canon EOS R5 001.jpg`

## Keep the sequence stable

Numbering follows the file list order. Use the sort control to choose **Date created**, **Date modified**, **Name**, **Size** or **Order added**. Changing the order renumbers the preview immediately.

To add a space or underscore between fields, add an **Add Text** rule or include the separator in the date format. EXIF rules join their value to the name with a single space.

## What if a photo has no EXIF date?

Screenshots, exported images and some edited files have no capture date. Set the **Fallback** field to something like `undated`. Files that are not images are left unchanged.

If you would rather use a file-system date for those photos, add a **Date Insertion** rule instead and choose **Date modified**. It always has a value on macOS.

## Only rename the photos

Add a filter to the EXIF rule with **Extension is** `jpg, heic, tiff, png` so the rule never tries to read a PDF or a movie in the same folder. Metadata rules already leave non-image files alone, but the filter makes the intent visible in the rule card.

## Check before you commit

- Preview a sample of rows. A date from 1970 or 1904 usually means the camera clock was wrong or the file has no date.
- Make sure the sequence has enough digits for the batch (three digits covers 999 photos).
- Keep a backup of the original folder until you are happy with the result.

## Undo if something is wrong

The rename is one operation. Press **Command-Shift-Z** to undo it, or open **History** and undo the exact batch. Files are never overwritten, so an existing name stops the batch rather than replacing a photo.

## Related guides

- [Rename photos by date on Mac](/blog/rename-photos-by-date-mac)
- [Every rule and how filters work](/apps/batchcraft/docs/rules-and-filters)
- [Undo and history](/apps/batchcraft/docs/undo-and-history)

## Tip

Try the shoot rename on a copy of a few photos first. Once the preview looks right, save the chain with **Presets → Save Preset…** and reuse it on the next shoot. The sidebar also has a built-in template, **Photos: EXIF date + sequence**, as a starting point.
