# Kuku's Magical Raksha Bandhan

A mobile-first, interactive Raksha Bandhan surprise journey for Kuku. Open `index.html` directly, or serve this folder locally with any static server.

## Personalize the surprise

1. Change the name and music path in [config/settings.js](config/settings.js).
2. Add photo objects in [config/memories.js](config/memories.js), then place local files in `assets/photos/`.
3. Add video objects in [config/videos.js](config/videos.js), then place `.mp4` files and thumbnails in `assets/videos/`.
4. Edit or add gift objects in [config/surprises.js](config/surprises.js). Supported gift types are `text`, `image`, and `video`.
5. Put the replaceable soundtrack at the path configured in `settings.backgroundMusic`, inside `assets/music/`.

The journey is intentionally staged: opening interaction, letter, gallery, video memories, quiz, gifts, emotional reveal, Rakhi ceremony, and final celebration. The media lightbox and all sections are generated from the configuration arrays, so new memories and gifts appear without changing the interaction code.

## Preview

```text
python3 -m http.server 4173
```

Then open `http://localhost:4173` in a browser. Music begins only after the first tap because mobile browsers commonly block autoplay.