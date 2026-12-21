---
title: How to Free Up Space on a Mac (Without Deleting Anything Important)
description: A safe, step-by-step way to find what fills your Mac's storage and clear gigabytes in minutes, by hand or with one scan.
date: 2026-11-20
updated: 2026-12-21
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

## More ways to reclaim space

**Use the built-in recommendations.** In **System Settings → General → Storage**, macOS lists suggestions such as storing files in iCloud, optimising storage and emptying the Trash automatically. These are worth a look, but check what each one does before turning it on. Storing files in iCloud, for example, moves them off your Mac.

**Understand purgeable space.** Some storage is counted as purgeable, which means macOS can remove it itself when it needs room, for example cached or already-synced items. It is not a problem to fix by hand, and the free-space figure can look lower than what you effectively have available.

**Check Mail and Messages.** Mail attachments and Messages attachments can quietly reach several gigabytes. Review them from the Storage settings and delete what you no longer need.

**Remove apps you no longer use.** The Storage settings list apps by size. Start with the biggest ones you have not opened in months.

**Look at Xcode leftovers.** If you develop for Apple platforms, old simulators and the `DerivedData` folder in `~/Library/Developer/Xcode` can be deleted safely. Xcode regenerates them.

## A quick order of attack

| Step | Typical payoff | Risk |
|---|---|---|
| Empty the Trash | Varies | Low, but it is permanent |
| Delete old installers in Downloads | Hundreds of MB to several GB | Low |
| Remove old iPhone backups | Often several GB each | Check you no longer need them |
| Delete large forgotten files | Can be the biggest win | Look before you delete |
| Clear caches | Usually modest | Low, apps rebuild them |

## When free space does not go up

If you delete files and the number barely moves, empty the Trash first, since deleted files still count until you do. Then restart your Mac, which lets macOS release temporary files and recalculate the figure. If System Data stays large, the cause is usually caches, logs or local snapshots, and a tool that names each slice, such as [MyMacStorage](/apps/mymacstorage), is faster than guessing.
