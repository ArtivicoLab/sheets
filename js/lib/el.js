// Props become DOM properties (textContent, onclick, value...), except names the
// DOM has no writable property for, which become attributes.
const ATTRS = new Set(['list']);

export function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key in node && !ATTRS.has(key)) node[key] = value;
    else node.setAttribute(key, value);
  }
  node.append(...[].concat(children).filter((c) => c != null));
  return node;
}
