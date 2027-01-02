import React, { useEffect, useState } from 'react';
import Giscus from '@giscus/react';

// Height of the widget for a discussion with no comments yet (sign-in prompt
// and comment box), the same at every screen width. Reserved up front so the
// content below moves as little as possible when the widget loads.
const EMPTY_HEIGHT = 282;

/** Theme of the page, following the toggle and the system setting. */
const useSiteTheme = () => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const root = document.documentElement;
    const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => {
      const current = root.getAttribute('data-theme');
      const system = darkQuery.matches ? 'dark' : 'light';
      setTheme(current === 'dark' || current === 'light' ? current : system);
    };
    update();

    const observer = new MutationObserver(update);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    darkQuery.addEventListener('change', update);
    return () => {
      observer.disconnect();
      darkQuery.removeEventListener('change', update);
    };
  }, []);

  return theme;
};

/**
 * Comments of a post, loaded on click: the widget sends the reader's IP
 * address to giscus.app and GitHub.
 */
export const Comments = ({ term, lang }) => {
  const theme = useSiteTheme();
  const [loaded, setLoaded] = useState(false);

  // Back from signing in to GitHub through the widget
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('giscus')) {
      setLoaded(true);
    }
  }, []);

  return (
    <div id="comments" style={{ minHeight: EMPTY_HEIGHT }}>
      {loaded ? (
        <Giscus
          repo="edbzn/edbzn.dev"
          repoId="MDEwOlJlcG9zaXRvcnk5OTQ4MDU0Mw=="
          category="Comments"
          categoryId="DIC_kwDOBe3z384CkeQh"
          mapping="specific"
          term={term}
          strict="0"
          reactionsEnabled="0"
          emitMetadata="0"
          inputPosition="bottom"
          theme={theme}
          loading="eager"
          lang={lang}
        />
      ) : (
        <div className="embed-placeholder" style={{ minHeight: EMPTY_HEIGHT }}>
          <p className="embed-title">Comments</p>
          <button
            type="button"
            className="consent-button"
            onClick={() => setLoaded(true)}
          >
            Load comments
          </button>
          <p className="embed-notice">
            Comments are hosted on GitHub Discussions. Loading them shares your
            IP address with giscus and GitHub (
            <a href="/privacy/#comments-and-embeds">details</a>).
          </p>
        </div>
      )}
    </div>
  );
};
