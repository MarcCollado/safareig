import React from 'react';
import Cover from '../components/cover';
import Episode from '../components/episode';
import Follow from '../components/follow';
import Footer from '../components/footer';
import Press from '../components/press';
import Seo from '../components/seo';
import Share from '../components/share';
import Related from '../components/related';
import Subscribe from '../components/subscribe';
import {
  GlobalContainer,
  MainContainer,
  LeftPanelContainer,
  EpisodesContainer,
} from '../utils/containers';
import useSiteMetadata from '../utils/useSiteMetadata';

// Page Component

const EpisodePage = ({ location, pageContext }) => {
  const { siteUrl } = useSiteMetadata();

  return (
    <GlobalContainer>
      <MainContainer>
        <LeftPanelContainer>
          <Cover location={location.pathname} />
          <Subscribe />
          <Share />
          <Follow />
          <Press />
        </LeftPanelContainer>
        <EpisodesContainer>
          <Episode
            audioFile={pageContext.audioFile}
            date={pageContext.date}
            episodeNumber={pageContext.episodeNumber}
            showDescription={pageContext.showDescription}
            showNotes={pageContext.showNotes}
            title={pageContext.title}
            url={`${siteUrl}${location.pathname}`}
          />
          <Related
            episodeTitle={pageContext.title}
            relatedEpisodes={pageContext.relatedEpisodes}
          />
        </EpisodesContainer>
      </MainContainer>
      <Footer />
    </GlobalContainer>
  );
};

export default EpisodePage;

export const Head = ({ location, pageContext }) => (
  <Seo
    description={pageContext.showDescription}
    pathname={location.pathname}
    title={pageContext.title}
  />
);
