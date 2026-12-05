# Photos

- `gallery/` – school and master photos. Register each photo once in `src/data/photos.ts`
  (both alt texts, `todoReplace` flag), then list its id in `src/data/gallery.ts` to show it in the
  gallery on the Daily life page. `gallery/originals/` holds untouched files where a copy was trimmed.
- `gallery/shi_yanpeng/` – Shi Yanpeng (Dec 2026); `meditation_hd.jpg` is also the home page photo.
- `master/` – the portrait of Shi Yantao and an early photo of Shi Yanpeng (hidden entry in `src/data/masters.ts`;
  originals in `master/originals/`). Master portraits are chosen in `src/data/masters.ts` (`image`, `imagePosition`).
- `posters/` – poster frames for video clips (see `src/data/videos.ts`).
- `chinese_traditional_paintings/`, `background/`, `header/` – sources of the previous design (paintings, rice paper,
  ink landscape); not used by the site any more.

Originals can be large (JPEG, 2000–3000 px wide is ideal); Astro generates AVIF/WebP in several sizes at
build time and never wider than the original. Inventory and replacement list: `images.todo.md` in the repo root.
