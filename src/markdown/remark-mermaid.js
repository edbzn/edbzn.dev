import { createMermaidRenderer } from 'mermaid-isomorphic';
import { visit } from 'unist-util-visit';

/** Renders ```mermaid blocks to inline SVG at build time (with Playwright). */
export const remarkMermaid = (options) => {
  const render = createMermaidRenderer();

  return async (tree, file) => {
    const nodes = [];
    visit(tree, { type: 'code', lang: 'mermaid' }, (node) => {
      nodes.push(node);
    });
    // No need to start a browser
    if (nodes.length === 0) return;

    const results = await render(
      nodes.map((node) => node.value),
      options
    );
    results.forEach((result, index) => {
      if (result.status === 'rejected') {
        file.fail(result.reason, nodes[index]);
      }
      Object.assign(nodes[index], {
        type: 'paragraph',
        children: [{ type: 'html', value: result.value.svg }],
      });
    });
  };
};
