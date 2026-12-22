# Vaidu Birthday Surprise

This project is the original `Vaidu_Birthday_Wishes.html` reorganized into separate files.

## Project structure

- `index.html` — original page markup
- `css/style.css` — extracted original CSS
- `js/script.js` — extracted original JavaScript
- `assets/images/` — place the missing local image here
- `assets/audio/` — reserved for local audio assets; the original online music URL is retained

## Run

Open `index.html` in a modern browser. For best results, serve the folder with a local development server (for example, VS Code Live Server).

## Asset note

The original HTML referenced one image through a Windows-specific path on the original author's computer. That path cannot work on another device. The reference has been changed to:

`assets/images/childhood-memory.jpeg`

Place the exact original image in `assets/images/` with that filename. The other gallery images and birthday music retain their original online URLs.

## Preservation note

The existing HTML content, CSS rules, JavaScript logic, animation definitions, messages, IDs, classes, and external media URLs were preserved. Only the embedded CSS and JavaScript were moved to external files, and the machine-specific image path was made portable.
