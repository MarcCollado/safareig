import React from 'react';
import { graphql } from 'gatsby';
import styled from 'styled-components';

import Bio from '../components/bio';
import Cover from '../components/cover';
import EpisodeLink from '../components/episode-link';
import Follow from '../components/follow';
import Footer from '../components/footer';
import Press from '../components/press';
import Seo from '../components/seo';
import Share from '../components/share';
import Start from '../components/start';
import Subscribe from '../components/subscribe';
import {
  GlobalContainer,
  MainContainer,
  LeftPanelContainer,
  EpisodesContainer,
} from '../utils/containers';
import { trimDescriptions } from '../utils/node';

const HeaderContainer = styled(MainContainer)`
  margin-block-end: 32px;

  @media (min-width: 768px) {
    flex-flow: row-reverse nowrap;
    align-items: center;
  }
`;

const IndexPage = ({ data, location }) => {
  const episodes = data.allFeedSafareigFm?.nodes;

  const renderEpisodes = (episodes) => {
    return episodes.map((episode, i) => {
      const {
        title,
        contentSnippet: description,
        isoDate: date,
        itunes: { episode: episodeNumber },
      } = episode;

      const { showDescription } = trimDescriptions(description);

      return (
        <EpisodeLink
          key={episodeNumber}
          date={date}
          episodeNumber={episodeNumber}
          showDescription={showDescription}
          title={title}
        />
      );
    });
  };

  const generateStartEpisodes = () =>
    // Update start episodes here
    [34, 25, 19].map((i) => {
      const episode = episodes.find((e) => i === parseInt(e.itunes.episode));
      return { title: episode.title, episodeNumber: i };
    });

  return (
    <GlobalContainer>
      <HeaderContainer>
        <Cover location={location.pathname} />
        <Bio />
      </HeaderContainer>
      <MainContainer>
        <LeftPanelContainer>
          <Subscribe />
          <Share />
          <Follow />
          <Press />
        </LeftPanelContainer>
        <EpisodesContainer>
          <Start startEpisodes={generateStartEpisodes()} />
          {renderEpisodes(episodes)}
        </EpisodesContainer>
      </MainContainer>
      <Footer />
    </GlobalContainer>
  );
};

export default IndexPage;

export const Head = ({ location }) => <Seo pathname={location.pathname} />;

export const pageQuery = graphql`
  query {
    allFeedSafareigFm(sort: { isoDate: DESC }) {
      nodes {
        title
        contentSnippet
        isoDate(formatString: "YYYY / MM / DD")
        itunes {
          episode
        }
      }
    }
  }
`;
