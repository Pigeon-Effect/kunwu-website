# Photos

- `gallery/` – school and master photos. Register each photo once in `src/data/photos.ts`
  (both alt texts, `todoReplace` flag), then list its id in `src/data/gallery.ts` to show it in the
  gallery on the Gallery page. `gallery/originals/` holds untouched files where a copy was trimmed.
- `gallery/shi_yanpeng/` – Shi Yanpeng (Dec 2026).
- `gallery/Wu Shifu/` – eight photos (Dec 28, 2026); `meditation.jpg` is also the home page photo. The `.ARW` files are camera
  RAWs, not in git; `bogenschiessen.jpg`, `meditation.jpg` and `schwert.jpg` were made from them.
- `gallery/master/` – the portraits of Shi Yansong and Shi Yantao (Dec 28, 2026). Master portraits are chosen in `src/data/masters.ts` (`image`, `imagePosition`).
- `posters/` – poster frames for video clips (see `src/data/videos.ts`).
- `chinese_traditional_paintings/`, `background/`, `header/` – sources of the previous design (paintings, rice paper,
  ink landscape); not used by the site any more.

Originals can be large (JPEG, 2000–3000 px wide is ideal); Astro generates AVIF/WebP in several sizes at
build time and never wider than the original. Inventory and replacement list: `images.todo.md` in the repo root.
