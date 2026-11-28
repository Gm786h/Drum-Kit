# Drum Kit

An interactive in-browser drum kit. Play seven drum sounds by clicking the on-screen pads or pressing keys on your keyboard. Built with plain HTML, CSS and JavaScript.

## Features

- Seven drum sounds: four toms, snare, crash and kick
- Works with mouse/touch clicks **and** keyboard input
- No dependencies and no build step

## Key Mapping

| Key | Sound |
| --- | --- |
| `w` | Tom 1 |
| `a` | Tom 2 |
| `s` | Tom 3 |
| `d` | Tom 4 |
| `j` | Snare |
| `k` | Crash |
| `l` | Kick bass |

## Getting Started

```bash
git clone https://github.com/Gm786h/Drum-Kit.git
cd Drum-Kit
```

Open `index.html` in a browser, or serve it locally:

```bash
npx serve .
```

> Browsers block audio until the page has received a user interaction, so click the page or press a key first.

## Project Structure

```text
Drum-Kit/
├── index.html     # Markup and drum pads
├── styles.css     # Styling
├── index.js       # Key/click → sound mapping
└── *.mp3 / *.png  # Audio samples and pad artwork
```

## How It Works

`index.js` keeps a `sounds` map from key to audio file. Both the button `click` handlers and the document `keypress` listener call `makeSound(key)`, which plays the matching sample with the Web `Audio` API.

## Roadmap

- Pad press animation
- Touch-friendly layout polish
- Volume control

## License

No license file is included yet; add one (e.g. MIT) before reusing or redistributing this project.
