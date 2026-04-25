# Drop your videos here

The "Learning out loud" section on the site looks for these filenames:

| Filename                       | Video card                                        |
| ------------------------------ | ------------------------------------------------- |
| `embeddings.mp4`               | "What is an embedding?"                           |
| `attention.mp4`                | "Attention, demystified"                          |
| `labeling-event-data.mp4`      | "Labeling financial events (the hard part)"       |

## How to use

1. Export your video as an **MP4** (H.264 / AAC). Most phones and screen recorders already do this.
2. Name it to match one of the rows above and drop it in this `videos/` folder.
3. Refresh the site. The card's play button will now play the video in place.

If a filename doesn't match yet, clicking the play button will show a small
"Video coming soon" toast instead of breaking anything.

## Want to add a new card?

Open `index.html`, scroll to `<!-- ===== Videos ===== -->`, and copy one of the
`<article class="video-card">` blocks. Change:

- `data-video="./videos/your-file.mp4"` to the file you're uploading
- The `<h3>` title and `<p>` blurb
- Optionally, the chalkboard SVG inside `.chalk` for a different visual

## Tips

- **Keep them short** — 2 to 5 minutes plays best on the page.
- **Compress** — a tool like [HandBrake](https://handbrake.fr/) can shrink a
  20 MB recording to ~5 MB with no visible quality loss.
- **Thumbnail option** — if you want a still frame poster instead of the
  chalkboard SVG, add a `poster="./videos/your-thumb.jpg"` attribute to the
  `<video>` tag that `script.js` creates (or edit the markup directly).
