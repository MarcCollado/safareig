// CommonJS so both gatsby-node.js and the site's components can use it

// Generate a random Int within a given range
exports.getRandom = function (min, max) {
  min = Math.ceil(parseInt(min));
  max = Math.floor(parseInt(max));

  // max not inclusive
  return Math.floor(Math.random() * (max - min) + min);
};

// Pick up to n distinct random items from an array
exports.getRandomItems = function (items, n) {
  const pool = [...items];
  const picked = [];

  while (picked.length < n && pool.length > 0) {
    const [item] = pool.splice(exports.getRandom(0, pool.length), 1);
    picked.push(item);
  }

  return picked;
};

exports.trimDescriptions = function (
  fullDescription,
  fullDescriptionHtml = '',
) {
  // Show description as string
  fullDescription = fullDescription.toString();
  const i = fullDescription.indexOf('Show notes:');
  const showDescription = fullDescription.substring(0, i - 1);
  // Show notes as HTML
  const j = fullDescriptionHtml.indexOf('notes:</strong></p>');
  const showNotes = fullDescriptionHtml.substring(j + 19);
  return {
    showDescription: showDescription,
    showNotes: showNotes,
  };
};
