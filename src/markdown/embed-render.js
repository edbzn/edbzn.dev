// @ts-check

/**
 * Placeholder of a third-party embed. Nothing is requested from the provider
 * until the reader clicks the button (see src/scripts/embeds.js): loading the
 * iframe gives it their IP address and lets it set cookies. Without
 * JavaScript, the link still leads to the content.
 */

const PRIVACY_POLICIES = {
  YouTube: 'https://policies.google.com/privacy',
  CodeSandbox: 'https://codesandbox.io/legal/privacy',
  StackBlitz: 'https://stackblitz.com/privacy-policy',
};

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/**
 * @param {{
 *   provider: keyof typeof PRIVACY_POLICIES,
 *   src: string,
 *   title: string,
 *   link?: string,
 *   allow?: string,
 *   sandbox?: string,
 * }} embed `link` is the page to open instead of the embed, `src` by default.
 */
export function renderEmbed({
  provider,
  src,
  title,
  link = src,
  allow,
  sandbox,
}) {
  const data = Object.entries({ src, title, allow, sandbox })
    .filter(([, value]) => value)
    .map(([name, value]) => ` data-${name}="${escapeHtml(value)}"`)
    .join('');

  return (
    `<div class="embed${provider === 'YouTube' ? ' embed--video' : ''}"${data}>` +
    `<div class="embed-placeholder">` +
    `<p class="embed-title">${escapeHtml(title)}</p>` +
    `<button type="button" class="consent-button" data-embed-load>Load from ${provider}</button>` +
    `<p class="embed-notice">Loading it shares your IP address with ${provider}, which may set cookies ` +
    `(<a href="${PRIVACY_POLICIES[provider]}">privacy policy</a>). ` +
    `<a href="${escapeHtml(link)}">Open on ${provider}</a> instead.</p>` +
    `</div></div>`
  );
}
