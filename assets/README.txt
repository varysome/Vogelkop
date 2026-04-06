Vogelkop — project photos (quality)

How to update hero-house.jpg, work-02.jpg, work-03.jpg without losing quality
---------------------------------------------------------------------------
• Export from your editor at the size you want (e.g. 1920–2400 px on the long
  side, JPEG quality ~85–92).

• Copy the files into this folder with Finder (drag-and-drop), replacing the
  existing JPEGs. Do not send photos through chat if you need full resolution —
  attachments are often resized to ~1024 px wide.

• After replacing, edit index.html: set each <img> width="" and height="" to the
  actual pixel dimensions of the new file (macOS: Preview → Tools → Show Inspector,
  or run: sips -g pixelWidth -g pixelHeight path/to/file.jpg).

• Do not upscale small JPEGs with sips, ImageMagick, or similar to “match” another
  image’s pixel size — that only interpolates pixels and looks softer than a true
  high-res export.

Hero image: work-01.jpg (top of homepage) — same rules apply if you replace it.
