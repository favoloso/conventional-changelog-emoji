module.exports = {
  language: "en",
  showEmojiPerCommit: false,
  minorForBreakingInDevelopment: true,
  tagPrefix: "",
  emojis: {},
  rules: {
    "emoji-from-type": true,
    "emoji-known": true,
    "emoji-require": true,
    "spaces-between": true,
    "header-full-stop": false,
    "header-max-length": false,
    "subject-case": [2, { case: "sentence-case" }],
    "subject-require": true,
    "body-leading-blank": true
  }
};
