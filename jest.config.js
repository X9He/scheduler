module.exports = {
  preset: '@react-native/jest-preset',
  transformIgnorePatterns: [
    'node_modules/(?!(@react-native(-community|-menu)?|react-redux|immer|reselect|react-native(-[^/]+)?|@react-navigation|nanoid|use-latest-callback)/)',
  ],
};
