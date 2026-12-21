---
name: MyMacStorage
tagline: Disk cleanup for Mac, done safely.
description: A native Mac storage cleaner and disk space analyzer. One scan shows exactly what fills your disk, then clears caches, duplicates and app leftovers to the Trash, so every cleanup is undoable.
category: Storage & Cleanup
icon: /apps/mymacstorage.svg
ogImage: /og/mymacstorage.jpg
version: "1.4"
requirements: macOS 14 Sonoma or later
architectures: [Apple silicon, Intel]
size: 12 MB
released: 2026-10-29
updated: 2026-12-21
featured: true
order: 1
status: available
website: https://mymacstorage.com

pricing:
  type: one-time
  note: One-time payment · Mac and Windows
  perks:
    - All six tools, no limits
    - One key for Mac and Windows
    - Every future update included
    - No account, no subscription
  # Must mirror the fixed per-country prices on the product in Dodo Payments. US is the default for everyone else.
  prices:
    US: { currency: USD, amount: 14.99, text: "$14.99" }
    GB: { currency: GBP, amount: 14.99, text: "£14.99" }
    AU: { currency: AUD, amount: 14.99, text: "$14.99" }
    DE: { currency: EUR, amount: 14.99, text: "€14.99" }
    FR: { currency: EUR, amount: 14.99, text: "€14.99" }
    LU: { currency: EUR, amount: 14.99, text: "€14.99" }
    CH: { currency: CHF, amount: 14.99, text: "CHF 14.99" }
    SZ: { currency: CHF, amount: 14.99, text: "CHF 14.99" }

checkout:
  # Live-mode Dodo product ID (pdt_...). Add testProductId for test mode.
  productId: pdt_0Nqvy4mDb5SWJiiPvz12m

highlights:
  - Maps your whole disk in one scan
  - Names every slice of the macOS storage bar, including System Data
  - Everything goes to the Trash, with one-click undo
  - Scans stay on your Mac. No filenames are ever uploaded

features:
  - title: Overview
    icon: chart-pie
    body: One scan, and your whole drive on one screen. Every coloured slice of the storage bar, named and sized.
  - title: Find
    icon: search
    body: Find any file as you type, in every folder, including the hidden ones Finder skips.
  - title: Space
    icon: layout-grid
    body: Your biggest files and folders, listed first. Old exports, VMs and backups rise straight to the top.
  - title: Cleanup
    icon: trash
    body: Caches, build files and old installers, grouped and added up, so you see what each cleanup frees.
  - title: Duplicates
    icon: copy
    body: Files that exist twice, matched byte for byte, never just by name.
  - title: Applications
    icon: layers
    body: Every app with its full size, plus the leftovers it leaves behind after you delete it.

screenshots:
  - src: https://res.cloudinary.com/dipzpwbbk/image/upload/c_crop,x_0,y_0,w_2460,h_1633/v1793287028/overview_lfyfha.jpg
    alt: The Overview screen showing disk usage by category
    width: 2460
    height: 1633
  - src: https://res.cloudinary.com/dipzpwbbk/image/upload/c_crop,x_0,y_5,w_2468,h_1644/v1793287591/space_sfc3mo.jpg
    alt: The Space tool listing the largest files and folders
    width: 2468
    height: 1644
  - src: https://res.cloudinary.com/dipzpwbbk/image/upload/v1793287712/cleanup_jxvrl2.jpg
    alt: Cleanup grouping caches, build files and installers
    width: 2460
    height: 1633
  - src: https://res.cloudinary.com/dipzpwbbk/image/upload/c_crop,x_0,y_6,w_2478,h_1645/v1793287842/application_gbl72t.jpg
    alt: Applications with their full size and leftovers
    width: 2478
    height: 1645

faqs:
  - q: Will it delete anything without asking?
    a: No. You review every item first, and everything goes to the Trash, so you can always drag it back.
  - q: Can I undo a cleanup?
    a: Yes. Undo puts a whole cleanup back in one click. Your files also stay in the Trash until you empty it yourself.
  - q: Does it upload my files or filenames?
    a: No. Scanning, hashing and duplicate matching all run on your Mac. Only your licence key is checked online.
  - q: Is there a free trial?
    a: No. MyMacStorage costs $14.99 once, with no trial and no subscription, and a 2-day refund if it isn't for you.
  - q: Can I use one licence on Windows too?
    a: Yes. One key works with both the Mac and Windows versions.
  - q: Which Macs are supported?
    a: Every Mac running macOS 14 Sonoma or later, on both Apple silicon and Intel.

seo:
  title: "MyMacStorage: Safe Mac Storage Cleaner & Disk Space Analyzer"
  description: Mac storage full? MyMacStorage finds caches, duplicates and app leftovers in one scan and moves them to the Trash, so every cleanup is undoable. $14.99 once.
  keywords: [mac storage cleaner, disk space analyzer mac, free up space on mac, system data mac, mac cleaner]
---

## Your storage bar, finally explained

System Settings shows a coloured bar and a few vague labels. **MyMacStorage** takes that same bar and names every slice, so you know what to keep and what to clear. Most disk space analyzers stop at a chart. MyMacStorage ties every slice to the files behind it, so you go from "what is this?" to cleared in the same window.

## Safe by design

- **Nothing is deleted.** Every cleanup moves files to the Trash.
- **One-click undo.** Put a whole cleanup back exactly where it was.
- **Private.** Scans, hashing and duplicate matching all run on your Mac.

## What usually fills a Mac

| Safe to clear | Worth a second look |
| --- | --- |
| Browser and app caches | System Data |
| Xcode DerivedData and simulators | Large, forgotten files |
| Old `.dmg` and `.pkg` installers | Duplicate photos and downloads |

Want to do it by hand first? Read our guide on [how to free up space on a Mac](/blog/how-to-free-up-space-on-mac).

## How it compares to doing it by hand

System Settings shows the categories but not the files behind them, and Finder cannot sort a whole drive by size or show hidden folders at a glance. You can clear space by hand, but you spend the time hunting. MyMacStorage does the hunting in one scan, then leaves the decision to you.

- **Finding big files:** by hand, you open folders one at a time. Here, Space lists your biggest files and folders first.
- **Duplicates:** by hand, you compare names and hope. Here, files are matched byte for byte, and you pick which copy to keep.
- **Leftovers from deleted apps:** by hand, you search Library folders. Here, Applications shows each app's full size plus what it leaves behind.
- **Getting it wrong:** by hand, a mistaken delete can be permanent. Here, everything goes to the Trash and one click undoes a whole cleanup.

## Who it's for, and who it's not for

**A good fit if** your Mac says the disk is almost full, System Data is huge and unexplained, or you want to review what is safe to clear before anything moves.

**Probably not for you if** you only need to empty the Trash or delete a few files you already know about. Finder does that for free.

## Getting started

1. Install the app and, if macOS asks, use **Open Anyway** once in System Settings, because the app is sold directly rather than through the App Store.
2. Turn on **Full Disk Access** for MyMacStorage. Without it the scan still works, but System Data stays partly unexplained.
3. Click **Scan**. A typical Mac takes under a minute.
4. Review each group in **Cleanup**, tick what you want to clear, and choose **Move to Trash**.

See [Run your first scan](/apps/mymacstorage/docs/first-scan) and [Clean up and undo](/apps/mymacstorage/docs/clean-up-and-undo) for the full walkthrough.

## Your licence

You get your licence key by email from Dodo Payments right after checkout. One key activates both the Mac and Windows versions. To move to a new Mac, deactivate on the old one under **MyMacStorage → Licence…**, then activate on the new one. If you no longer have the old Mac, email us and we will reset it.
