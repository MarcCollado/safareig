import { useState, useEffect } from 'react';
import { useStaticQuery, graphql } from 'gatsby';

import { getRandom } from './node';

// Returns the latest episode number until the page hydrates, then a random
// one, so the server-rendered HTML and the first client render match
const useRandomEpisode = () => {
  const data = useStaticQuery(graphql`
    query RandomEpisodeQuery {
      allFeedSafareigFm(sort: { isoDate: DESC }) {
        nodes {
          itunes {
            episode
          }
        }
      }
    }
  `);

  const episodes = data.allFeedSafareigFm.nodes;
  const [episode, setEpisode] = useState(episodes[0].itunes.episode);

  useEffect(() => {
    setEpisode(episodes[getRandom(0, episodes.length)].itunes.episode);
  }, [episodes]);

  return episode;
};

export default useRandomEpisode;
