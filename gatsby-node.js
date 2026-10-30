const path = require('path');
const utils = require('./src/utils/node');

exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions;
  const episodePage = path.resolve(`src/components/episode-page.js`);
  const episodesGQL = await graphql(`
    {
      allFeedSafareigFm(sort: { isoDate: DESC }) {
        nodes {
          title
          content
          contentSnippet
          isoDate(formatString: "YYYY / MM / DD")
          itunes {
            episode
          }
          enclosure {
            url
          }
        }
        totalCount
      }
    }
  `);

  if (episodesGQL.errors) {
    reporter.panicOnBuild(`Error loading episodes:`, episodesGQL.errors);
    return;
  }

  const episodes = episodesGQL.data.allFeedSafareigFm.nodes;
  const episodesLength = parseInt(episodes.length);
  const episodesCount = parseInt(episodesGQL.data.allFeedSafareigFm.totalCount);

  // Create a page for each episode through path
  if (episodesLength > 0 && episodesLength === episodesCount) {
    episodes.forEach((e) => {
      // Get episode information from XML
      const {
        title,
        isoDate: date,
        itunes: { episode: episodeNumber },
        enclosure: { url: audioFile },
      } = e;

      // Generate show description and show notes
      const { showDescription } = utils.trimDescriptions(
        e.contentSnippet,
        e.content,
      );
      const { showNotes } = utils.trimDescriptions(e.contentSnippet, e.content);

      // Generate three related episodes, picked at random from every other
      // episode but the first one
      const relatedEpisodes = utils
        .getRandomItems(
          episodes.filter((r) => r !== e && parseInt(r.itunes.episode) > 1),
          3,
        )
        .map((r) => ({ title: r.title, episodeNumber: r.itunes.episode }));

      createPage({
        component: episodePage,
        context: {
          audioFile,
          showDescription,
          showNotes,
          date,
          episodeNumber,
          relatedEpisodes,
          title,
        },
        path: `${episodeNumber}/`,
      });
    });
  }

  // Fetch markdowns

  const postPage = path.resolve(`src/components/post-page.js`);

  // Fetch all markdown posts
  const postsGQL = await graphql(`
    {
      allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/content/articles/" } }
        sort: { frontmatter: { date: DESC } }
      ) {
        edges {
          node {
            frontmatter {
              author
              date(formatString: "YYYY / MM / DD")
              featured
              meta
              path
              published
              tags
              title
            }
            html
            id
            timeToRead
            wordCount {
              words
            }
          }
        }
      }
    }
  `);

  if (postsGQL.errors) {
    reporter.panicOnBuild(`Error loading posts:`, postsGQL.errors);
    return;
  }

  // posts -> [node, node, ..., node]
  const posts = postsGQL.data.allMarkdownRemark.edges.map((p) => p.node);

  // Only what PostLink needs, so a post's page data doesn't carry the full
  // HTML of its adjacent posts
  const toPostLink = (node) =>
    node && {
      id: node.id,
      frontmatter: node.frontmatter,
      timeToRead: node.timeToRead,
    };

  // Create a page for each post through path
  posts.forEach((post, index) => {
    const { author, date, featured, meta, path, published, tags, title } =
      post.frontmatter;
    const { html, timeToRead } = post;
    // Get the previous (older) and next (newer) post
    const older = posts[index + 1];
    const newer = posts[index - 1];
    // The oldest and newest posts get a random post in place of the missing one
    const [random] = utils.getRandomItems(
      posts.filter((p) => p !== post && p !== older && p !== newer),
      1,
    );
    const prev = toPostLink(older || random);
    const next = toPostLink(newer || random);

    createPage({
      component: postPage,
      context: {
        author,
        date,
        featured,
        html,
        meta,
        next,
        prev,
        published,
        tags,
        timeToRead,
        title,
      },
      path: path,
    });
  });
};

// Import the SVGs in content/assets as React components
exports.onCreateWebpackConfig = ({ actions, getConfig, rules }) => {
  const config = getConfig();
  const imagesRule = rules.images();
  const assets = path.resolve(__dirname, 'content/assets');

  config.module.rules = [
    ...config.module.rules.filter(
      (rule) => String(rule.test) !== String(imagesRule.test),
    ),
    // Every other image keeps Gatsby's default loader
    { ...imagesRule, exclude: { and: [assets, /\.svg$/] } },
    {
      test: /\.svg$/,
      include: assets,
      use: [{ loader: '@svgr/webpack', options: { svgo: false } }],
    },
  ];

  actions.replaceWebpackConfig(config);
};
