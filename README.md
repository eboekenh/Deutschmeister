# DeutschMeister

German dialogues for everyday life and work on the levels B1 to C2, with a personal dictionary. The interface is available in Turkish and German.

**Live demo:** https://deutschmeisterr.netlify.app

## Why

Before an important conversation you need phrases that fit the situation, and a place to find them again later.

## Features

- Dialogues by level with translation, vocabulary, exercises and writing tasks
- Built-in German voice for single sentences and whole dialogues
- Personal dictionary with own entries
- Flashcards and notes, stored in the browser

## Feedback and fix

- **Feedback:** On another person's device the German words were read with an English voice. On mine they sounded German.
- **Cause:** The app had no voice of its own. It asked the device to speak, so the result depended on the voices installed there. Without a German voice the device uses its default voice.
- **Fix:** The German voice is now part of the app as audio files, so all dialogues and ready-made words sound the same on every device. For own dictionary entries, the app only uses a German voice of the device. If there is none, it says so.

## Voice

The files in `audio/` were generated with [Piper](https://github.com/OHF-Voice/piper1-gpl) and the German voice [Thorsten](https://github.com/thorstenMueller/Thorsten-Voice) (CC0). `audio/list.js` connects each text to its file.

## Tests

```bash
node --test tests/*.test.js
```

## Run it locally

```bash
python3 -m http.server 8000
```

Open http://127.0.0.1:8000. The app is in `index.html`, the voice in `german-voice.js` and `audio/`.
