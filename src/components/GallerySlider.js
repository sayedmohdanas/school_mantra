import React from 'react';
import {Image, StyleSheet, View, TouchableHighlight} from 'react-native';

import Swiper from 'react-native-swiper';
import Colors from '../common/Colors';
const Slider = props => {
  return (
    <>
      <Swiper
        loop={true}
        autoplayTimeout={4}
        autoplay={true}
        dotStyle={{
          height: 15,
          width: 15,
          borderRadius: 15,
          borderColor: Colors.whiteText,
          borderWidth: 1,
        }}
        activeDotStyle={{
          height: 15,
          width: 15,
          borderRadius: 15,
          borderColor: Colors.whiteText,
          borderWidth: 1,
          backgroundColor: Colors.whiteText,
        }}
        showsPagination={true}
        paginationStyle={{marginVertical: '-.5%'}}
        style={styles.swiper}>
        {props.children}
      </Swiper>
    </>
  );
};
export const RenderItem = props => {
  return (
    <View style={[styles.itembox,{justifyContent:"center",alignItems:"center"}]}>
      <Image
        source={{uri: props.source}}
        style={{height: 220, width: 300}}
        // resizeMode={'contain'}
      />
    </View>
  );
};
export const ImageRender = props => {
  return (
    <>
      <View style={{flex: 1, marginHorizontal: 16}}>
        <TouchableHighlight
          style={{
            height: 200,
            borderRadius: 10,
            marginHorizontal: 16,
          }}>
          <Image
            source={props.source}
            style={{
              height: 200,
              width: null,
              borderRadius: 10,
            }}
          />
        </TouchableHighlight>
      </View>
    </>
  );
};
const styles = StyleSheet.create({
  itembox: {
    height: 250,
    // marginHorizontal: 16,
    borderRadius: 20,
    // marginVertical: 10,
    backgroundColor:"red"
  },
  swiper: {
    height: 320,
    backgroundColor:"green"
  },
});
export default Slider;