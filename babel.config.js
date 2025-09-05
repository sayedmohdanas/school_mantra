module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    'react-native-worklets/plugin', // <-- new plugin for Reanimated 3+
  ],
};
