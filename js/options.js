// options.js: two parts that are OFF in the public copy. Read README.md before you turn one on.
export const OPTIONS = {
  aiTeacher: false,  // Grown-ups > AI teacher: talks with Claude through your own API key. Still experimental, see README.
  familySave: !/(\.github\.io|(?:^|\.)ifuentes\.net)$/i.test(globalThis.location?.hostname || ''), // "Play on all our devices": on with /api/save (server.mjs or Vercel), off on static GitHub Pages.
  ...(globalThis.WB_OPTIONS || {}), // the tests turn both on
};
