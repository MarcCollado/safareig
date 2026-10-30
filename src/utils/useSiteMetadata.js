import { useStaticQuery, graphql } from 'gatsby';

const useSiteMetadata = () => {
  const { site } = useStaticQuery(graphql`
    query SiteMetadataQuery {
      site {
        siteMetadata {
          header
          title
          description
          siteUrl
          author {
            name
          }
          social {
            email
            twitter
          }
        }
      }
    }
  `);

  return site.siteMetadata;
};

export default useSiteMetadata;
