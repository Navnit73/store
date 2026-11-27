---
title: Install MyMacStorage
description: Download, install and open MyMacStorage for the first time, including the one-time macOS security step.
section: Getting started
order: 1
updated: 2026-11-24
---

## Requirements

- macOS 14 Sonoma or later
- Apple silicon (M1 or later) or Intel Mac

## Install the app

1. Open **MyMacStorage.dmg** from the link in your purchase email.
2. Drag **MyMacStorage** into **Applications**.
3. Open **MyMacStorage** from Applications.

## Open it the first time

MyMacStorage is sold directly, not through the App Store, so macOS asks you to confirm the first launch.

1. macOS shows "Apple could not verify 'MyMacStorage' is free of malware". Click **Done** (not Move to Trash).
2. Open **System Settings → Privacy & Security**, scroll to "MyMacStorage was blocked to protect your Mac" and click **Open Anyway**.
3. Click **Open Anyway** once more. From now on the app opens normally.

You only do this once, and again after installing an update.

> **"Open Anyway" isn't there?** It appears for about an hour after step 1. Open the app again, then go back to Privacy & Security.

### Prefer Terminal?

This removes the download flag so the warning is not shown:

```bash
xattr -dr com.apple.quarantine /Applications/MyMacStorage.app
```
