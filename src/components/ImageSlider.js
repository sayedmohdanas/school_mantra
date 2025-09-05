import React, { useState, useRef, useEffect } from 'react';
import { View, FlatList, Image, StyleSheet, Dimensions, ImageBackground } from 'react-native';
import Colors from '../common/Colors';
import DeviceInfo from 'react-native-device-info';

const ImageSlider = ({ images, autoScrollInterval }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const handleScroll = (event) => {
    const { contentOffset } = event.nativeEvent;
    const index = Math.round(contentOffset.x / Dimensions.get('window').width);
    setCurrentIndex(index);
  };

  const scrollToNext = () => {
    const newIndex = (currentIndex + 1) % images.length;
    setCurrentIndex(newIndex);
    flatListRef.current.scrollToIndex({ index: newIndex });
  };

  useEffect(() => {
    const intervalId = setInterval(scrollToNext, autoScrollInterval);
    return () => {
      clearInterval(intervalId);
    };
  }, [currentIndex]);

  const renderItem = ({ item }) => (
    <ImageBackground source={{ uri: item }} style={styles.image} borderRadius={20} resizeMode='cover' />
  );

  const renderDot = (index) => (
    <View
      key={index}
      style={[
        styles.dot,
        { backgroundColor: index === currentIndex ? "#000D83" : '#C4C4C4' },
      ]}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={images}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item}
        renderItem={renderItem}
        onMomentumScrollEnd={handleScroll}
        ref={flatListRef}
        initialScrollIndex={currentIndex}
      />
      <View style={styles.dotsContainer}>
        {images.map((_, index) => renderDot(index))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: Dimensions.get('window').width - 30,
    marginHorizontal: 4,
    height: DeviceInfo.isTablet() ? 220 : 170, // Adjust the height as needed
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5, // Adjust the border radius as needed
    marginHorizontal: 5,
  },
});

export default ImageSlider;
