import React from 'react';
import { graphql, Link } from 'gatsby';
import { GatsbyImage } from 'gatsby-plugin-image';
import styled from 'styled-components';

import Footer from '../components/footer';
import Seo from '../components/seo';
import { FullPageCard, InnerCardContainer } from '../styled/cards';
import { PillLinkComposer } from '../styled/link';
import { GlobalContainer, MainContainer } from '../utils/containers';

import { fluid } from '../utils/fluid';
import useRandomEpisode from '../utils/useRandomEpisode';

const FourOFourImage = styled.div`
  width: 100%;
  margin-block-end: 24px;
  overflow: hidden;

  @media (min-width: 768px) {
    margin-block-end: ${fluid(24, 36)};
  }
`;

// Art direction: each image is only displayed (and lazy loaded) on its viewport
const MobileOnly = styled.div`
  @media (min-width: 768px) {
    display: none;
  }
`;

const DesktopOnly = styled.div`
  @media (max-width: 767.98px) {
    display: none;
  }
`;

const FourOFourContainer = styled.div`
  margin-block-end: 24px;
  display: flex;
  flex-flow: column nowrap;
  align-items: center;

  @media (min-width: 768px) {
    margin-block-end: ${fluid(24, 48)};
  }
`;

const FourOFourText = styled.p`
  margin-block-end: 36px;
  text-align: center;

  @media (min-width: 768px) {
    margin-block-end: ${fluid(36, 48)};
  }
`;

const NotFoundPage = ({ data }) => {
  const randomEpisode = useRandomEpisode();

  const fourOFourDesktop =
    data.fourOFourDesktop.nodes[0].childImageSharp.gatsbyImageData;
  const fourOFourMobile =
    data.fourOFourMobile.nodes[0].childImageSharp.gatsbyImageData;

  return (
    <GlobalContainer>
      <MainContainer>
        <FullPageCard>
          <InnerCardContainer>
            <FourOFourImage>
              <MobileOnly>
                <GatsbyImage
                  image={fourOFourMobile}
                  alt="Safareig 404 image"
                  style={{ width: '100%', height: '100%' }}
                />
              </MobileOnly>
              <DesktopOnly>
                <GatsbyImage
                  image={fourOFourDesktop}
                  alt="Safareig 404 image"
                  style={{ width: '100%', height: '100%' }}
                />
              </DesktopOnly>
            </FourOFourImage>
            <FourOFourContainer>
              <FourOFourText>
                Aquesta pàgina encara no existeix, però possiblement d'això en
                podríem parlar extensament en un capítol.
              </FourOFourText>
              <Link to={`/${randomEpisode}`}>
                <PillLinkComposer text="Escolta'ns" />
              </Link>
            </FourOFourContainer>
          </InnerCardContainer>
        </FullPageCard>
      </MainContainer>
      <Footer />
    </GlobalContainer>
  );
};

export default NotFoundPage;

export const Head = ({ location }) => (
  <Seo pathname={location.pathname} title="Pàgina no trobada | Safareig" />
);

export const pageQuery = graphql`
  query {
    fourOFourMobile: allFile(
      filter: { absolutePath: { regex: "/assets/404-mobile.png/" } }
    ) {
      nodes {
        childImageSharp {
          gatsbyImageData
        }
      }
    }
    fourOFourDesktop: allFile(
      filter: { absolutePath: { regex: "/assets/404-desktop.png/" } }
    ) {
      nodes {
        childImageSharp {
          gatsbyImageData
        }
      }
    }
  }
`;
