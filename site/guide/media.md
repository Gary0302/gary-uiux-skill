# Pictures and video

> Every picture proves something. If another would do as well, remove it.

## Must

- **Every image has a real source and a same-size fallback when it fails.**
- **Set width and height, or `aspect-ratio`.** The layout must not jump when the picture loads.
- **Text on a picture still meets the contrast rule.** Measure the brightest spot under the words.
- **Never bake words into a picture.** They cannot be read aloud, translated or found. Logos are the exception.
- **Never pass off stock or another business as the client's own.** Stock may show a material or a place, with a label.

## Default

- **Show the real product with real data first.** Illustration comes second.
- **Darken only the part behind the words.** 50 to 60% black fading out over 120 to 160px, not a veil over everything.
- **Give full-width photos their own phone crop.** 3:4 or 4:5, with its own focal point.
- **Use each photo once per page.**
- **Load the hero picture first and the rest with `loading="lazy"`.**
- **Crop uploads with `object-fit: cover`.** Test a dead link, no image, a very wide one and a dark transparent logo.
- **Build initials from whole characters.** `Intl.Segmenter`; an icon when there is no name.
- **Words inside a mockup stay at 12px or more.** Crop to one feature instead of shrinking the window.
- **Label a drawn mockup as one image.** Put `inert` on its fake controls.

## It depends

| When | Do |
|---|---|
| Autoplaying video | Muted and pausable; only the poster under reduced motion |
| A looping demo | Start and rest on the finished state |
| A mascot | It looks at the next step. Keep it away from bad news, money and medicine |
| Marks drawn over a camera view | Put a dark underlay beneath, and test against a bright scene |
