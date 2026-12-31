// Line height of the body text in rem (see src/styles/typography.css), the
// unit of the vertical spacing across the site.
const BASE_LINE_HEIGHT = 1.666;

/** `rhythm(2)` is two lines of body text: `3.332rem`. */
export const rhythm = (lines) =>
  `${parseFloat((lines * BASE_LINE_HEIGHT).toFixed(5))}rem`;
