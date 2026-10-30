import React from 'react';
import { Link } from 'gatsby';

import {
  FeaturedLinkComposer,
  InLineLinksContainer,
  PillLinkComposer,
} from '../styled/link';
import { HeaderDescription } from '../styled/text';
import { BioContainer } from '../utils/containers';
import useRandomEpisode from '../utils/useRandomEpisode';
import useSiteMetadata from '../utils/useSiteMetadata';

// Main Components

const Bio = () => {
  const { header, social } = useSiteMetadata();
  const randomEpisode = useRandomEpisode();

  return (
    <BioContainer>
      <h1>{header}</h1>
      <HeaderDescription>
        El teu aperitiu setmanal on analitzem com la tecnologia està canviant la
        societat que ens envolta. Cada dilluns, en 20 minuts, i exclusivament
        en&nbsp;català.
      </HeaderDescription>
      <InLineLinksContainer>
        <Link to={`/${randomEpisode}`}>
          <PillLinkComposer text="Escolta'ns" />
        </Link>
        <FeaturedLinkComposer
          color="black"
          href={social.twitter}
          text="Segueix-nos"
        />
      </InLineLinksContainer>
    </BioContainer>
  );
};

export default Bio;
