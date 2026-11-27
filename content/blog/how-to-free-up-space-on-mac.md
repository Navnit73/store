---
title: How to Free Up Space on a Mac (Without Deleting Anything Important)
description: A safe, step-by-step way to find what fills your Mac's storage and clear gigabytes in minutes, by hand or with one scan.
date: 2026-11-20
updated: 2026-11-24
author: The Macnestt team
tags: [Guides, Storage]
app: mymacstorage
seo:
  title: "How to Free Up Space on Mac Safely (Step by Step)"
---

A full disk slows macOS down, blocks updates and stops apps from saving. The fix is simple: **find what fills the disk first, then clear it in order of size.**

## 1. See what's using space

Open **System Settings → General → Storage**. The coloured bar shows the big categories. The problem is the grey "System Data" slice, which macOS doesn't explain.

## 2. Empty the easy wins

- **Downloads**: sort by size and delete old installers (`.dmg`, `.pkg`, `.zip`).
- **Trash**: empty it. Files in the Trash still use space.
- **iPhone backups**: open **Finder → your iPhone → Manage Backups** and remove old ones.

## 3. Clear caches safely

Apps rebuild caches when they need them, so clearing them is safe. Go to `~/Library/Caches`, and move folders for apps you use heavily to the Trash. Restart those apps.

## 4. Find large, forgotten files

In Finder, press **⌘F**, set **Kind** to **Other → File Size**, and search for files larger than 1 GB. Old video exports and virtual machines are common culprits.

## 5. Developers: clear build files

Xcode's `DerivedData`, old simulators and `node_modules` folders can easily take 50 GB or more.

## The faster way

[MyMacStorage](/apps/mymacstorage) does all of the above in one scan. It names every slice of the storage bar, including System Data, and moves what you choose to the Trash, so every cleanup is undoable.
