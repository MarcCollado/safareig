import React from 'react';

import useSiteMetadata from '../utils/useSiteMetadata';

// Rendered from each page's Head export
// https://www.gatsbyjs.com/docs/reference/built-in-components/gatsby-head/
const Seo = ({ description, pathname = '/', title, type = 'website' }) => {
  const site = useSiteMetadata();

  const pageTitle = title || site.title;
  const pageDescription = description || site.description;
  const image = `${site.siteUrl}/meta.png`;
  const url = `${site.siteUrl}${pathname}`;
  const twitterHandle = `@${site.social.twitter.split('/').pop()}`;

  return (
    <>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="author" content={site.author.name} />
      <link rel="canonical" href={url} />

      {/* OG TAGS — https://opengraphprotocol.org */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:email" content={site.social.email} />
      <meta property="og:type" content={type} />

      {/* TWITTER CARD */}
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:creator" content={twitterHandle} />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  );
};

export default Seo;
