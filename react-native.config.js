module.exports = {
    dependencies: {
      // Example: disable codegen for react-native-vector-icons
      'react-native-vector-icons': {
        platforms: {
          android: null,
        },
      },
      // disable for gesture handler
      'react-native-gesture-handler': {
        platforms: {
          android: null,
        },
      },
      // disable for reanimated
      'react-native-reanimated': {
        platforms: {
          android: null,
        },
      },
    },
  };
  