import { retext } from 'retext';
import retextSmartypants from 'retext-smartypants';
import { visit } from 'unist-util-visit';

/**
 * Curly quotes, dashes and ellipses. Runs on each text node on its own, after
 * the links are expanded and before the heading ids are computed: these ids
 * are public URLs, and depend on it.
 */
export const remarkSmartypants = () => (tree) => {
  const processor = retext().use(retextSmartypants);
  visit(tree, 'text', (node) => {
    node.value = String(processor.processSync(node.value));
  });
};
