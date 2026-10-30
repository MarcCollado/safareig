import React from 'react';
import styled from 'styled-components';

import {
  CardTitle,
  EpisodeCard,
  EpisodeTitle,
  InnerCardContainer,
} from '../styled/cards';
import {
  FeaturedLinkComposer,
  InLineLinksContainer,
  PillLinkComposer,
} from '../styled/link';
import { Meta } from '../styled/text';
import { fluid } from '../utils/fluid';
import useSiteMetadata from '../utils/useSiteMetadata';

import BookmarkSvg from '../../content/assets/bookmark.svg';

// Styled Components

// The page's main heading, one step larger than the cards' h2
const Title = styled(EpisodeTitle)`
  font-size: 24px;
  font-weight: 700;

  @media (min-width: 768px) {
    font-size: 19.2px;
  }

  @media (min-width: 1024px) {
    font-size: 21.6px;
  }

  @media (min-width: 1280px) {
    font-size: 24px;
  }
`;

const Audio = styled.audio`
  width: 100%;
  margin-block-start: 24px;
  margin-block-end: 36px;

  @media (min-width: 768px) {
    margin-block-start: ${fluid(24, 36)};
    margin-block-end: ${fluid(36, 48)};
  }
`;

const ShowNotes = styled.div`
  margin-block-start: 24px;
  margin-block-end: 36px;

  @media (min-width: 768px) {
    margin-block-start: ${fluid(24, 36)};
    margin-block-end: ${fluid(36, 48)};
  }

  & a {
    font-weight: 600;
    color: var(--darkBlue);
  }

  & ul {
    padding-inline-start: 24px;
  }

  // TO-DO: Fix for RSS.com parser update
  & li {
    margin-block-start: 1em;
    margin-block-end: 1em;
  }
`;

// Components

const Episode = ({
  audioFile,
  date,
  episodeNumber,
  showDescription,
  showNotes,
  title,
  url,
}) => {
  const { social } = useSiteMetadata();
  const shareText = encodeURIComponent(`Escolta ${title} a ${url}`);

  return (
    <EpisodeCard>
      <InnerCardContainer>
        <Meta>{date}</Meta>
        <Title as="h1">{`${episodeNumber}: ${title}`}</Title>
        <p>{showDescription}</p>
        <Audio
          controls
          src={audioFile}
          type="audio/mpeg"
          preload="none"
        ></Audio>
        <CardTitle>
          <BookmarkSvg aria-hidden="true" />
          <h2>Notes del Capítol</h2>
        </CardTitle>
        <ShowNotes
          dangerouslySetInnerHTML={{
            __html: showNotes
              .replace(/https:\/\/www.safareig.fm/g, '')
              .replace(/https:\/\/safareig.netlify.app/g, '')
              .replace(/href="h/g, `target="_blank" rel="noreferrer" href="h`),
          }}
        ></ShowNotes>
        <InLineLinksContainer>
          <PillLinkComposer
            href={`https://twitter.com/intent/tweet?text=${shareText}`}
            text="Comparteix"
          />
          <FeaturedLinkComposer
            color="black"
            href={social.twitter}
            text="Segueix-nos"
          />
        </InLineLinksContainer>
      </InnerCardContainer>
    </EpisodeCard>
  );
};

export default Episode;
