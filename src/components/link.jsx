import React from 'react';

/** Internal link. Pages are served with a trailing slash. */
export const Link = ({ to, ...props }) => (
  <a href={to.endsWith('/') ? to : `${to}/`} {...props} />
);
