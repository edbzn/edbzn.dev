import { SKIP, visit } from 'unist-util-visit';

const isImage = (node) =>
  node.type === 'image' ||
  (node.type === 'link' && node.children.every(isImage));
const isBlank = (node) => node.type === 'text' && !node.value.trim();

/** Takes images out of paragraphs that hold nothing else. */
export const remarkUnwrapImages = () => (tree) => {
  visit(tree, 'paragraph', (node, index, parent) => {
    const { children } = node;
    if (
      children.some(isImage) &&
      children.every((child) => isImage(child) || isBlank(child))
    ) {
      parent.children.splice(index, 1, ...children);
      return [SKIP, index + children.length];
    }
    return undefined;
  });
};
