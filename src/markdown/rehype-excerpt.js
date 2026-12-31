import rehypeInferDescriptionMeta from 'rehype-infer-description-meta';

/**
 * Exposes the beginning of the post in the frontmatter returned by
 * `render()`: `excerpt` for the RSS feed, and a slightly longer `summary` for
 * posts without a description.
 */
export const rehypeExcerpt = () => (tree, file) => {
  const truncate = (truncateSize) => {
    const target = { data: {} };
    rehypeInferDescriptionMeta({ truncateSize })(structuredClone(tree), target);
    return target.data.meta?.description ?? '';
  };
  Object.assign(file.data.astro.frontmatter, {
    excerpt: truncate(140),
    summary: truncate(160),
  });
};
