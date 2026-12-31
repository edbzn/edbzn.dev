import { SKIP, visit } from 'unist-util-visit';

/**
 * Injects the HTML produced by the other plugins (highlighted code, diagrams,
 * tweets, cards...) as it is, instead of having it parsed and serialized
 * again. MDX has no raw HTML of its own, so every `html` node is ours. Must
 * run last.
 */
export const remarkRawHtml = () => (tree) => {
  visit(tree, (node, index, parent) => {
    if (node.type !== 'html') return undefined;

    parent.children[index] = {
      type:
        parent.type === 'root' || parent.type === 'mdxJsxFlowElement'
          ? 'mdxJsxFlowElement'
          : 'mdxJsxTextElement',
      name: 'Fragment',
      attributes: [
        { type: 'mdxJsxAttribute', name: 'set:html', value: node.value },
      ],
      children: [],
    };
    return SKIP;
  });
};
