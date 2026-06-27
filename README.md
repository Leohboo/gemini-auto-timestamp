# Gemini Auto-Timestamp Extension

A lightweight Firefox extension built with Manifest V3 that automatically appends a new line and a localized timestamp (`YYYY-MM-DD HH:MM`) to your messages when you press **Enter** on Google Gemini.

## Features
* Intercepts the `Enter` keypress to inject a formatted timestamp before submission.
* Supports both standard text inputs and `isContentEditable` fields.
* Bypasses Gemini's instant submission layout to ensure correct formatting.

## How to Install Locally (Firefox)
1. Download or clone this repository to your computer.
2. Open Firefox and type `about:debugging` in the URL bar.
3. Click on **This Firefox** in the left sidebar.
4. Click the **Load Temporary Add-on...** button.
5. Select the `manifest.json` file from your downloaded folder.
