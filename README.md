# Our Little Universe

A static, mobile-first romantic memory book built with HTML, CSS, and JavaScript. No backend, API, or package installation is required.

## Photo collection

The site currently includes nine photographs:

- `img1.jpg`
- `img2.jpg`
- `img3.jpg`
- `img4.jpg`
- `img5.jpg`
- `file_000000001df48208b4552a11191329a3.png`
- `file_000000002eb47208b00444f72b655c78.png`
- `IMG_20260321_211332_224.jpg`
- `IMG_20260505_221641_617.jpg`

Photo metadata and individual captions are centralized in `js/photo-manifest.js`. To add a photo, place it in `images/` and add one object to `window.PHOTO_MEMORIES` with its exact `filename`, `imagePath`, `heading`, `quote`, and `description`. Memory numbers are assigned from the manifest order. Static hosting does not scan folders automatically.

## Optional music

No music file is currently included. To use your own royalty-free or personally licensed track:

1. Place it at `audio/music.mp3`.
2. In `js/script.js`, set `musicFile` to `"audio/music.mp3"`.
3. Use the floating music button after interacting with the page. Sound never autoplays.

The separate mute control can mute and unmute the player.

## Open locally

From this project folder, start a local server:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. Alternatively, use VS Code's Live Server extension.

## Features

- The original envelope, New Year welcome, swipeable memories, gift letter, question, celebration, and replay flow.
- A masonry scrapbook with full-screen photo viewing and previous/next navigation.
- An editable journey timeline, 24 rotating love notes, four revealable question cards, and a hidden heart note.
- Responsive layouts, reduced-motion support, fireworks, hearts, rose petals, and optional local music.

## Deploy free with Netlify

1. Create a free Netlify account.
2. Choose **Add new project** and select **Deploy manually**.
3. Drag the entire project folder into the upload area.
4. Open the generated `*.netlify.app` URL after deployment.
5. Share that public URL.

GitHub Pages is also supported for this static site.
