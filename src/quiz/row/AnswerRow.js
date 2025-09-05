import React from 'react';
import {Image, Text, View, TouchableOpacity} from 'react-native';
import {myStyle} from '../../common/myStyle';
import * as Animatable from 'react-native-animatable';
import Colors from '../../common/Colors';
const AnswerRow = props => {
  return (
    <View>
      {props.dataItem.item.a_type == 1 ? (
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: 20,
            paddingVertical: 15,
            marginTop: 10,
            borderRadius: 10,
            backgroundColor:
              props.dataItem.item.is_correct == 1
                ? '#E1F0E9'
                : props.dataItem.item.a_id == props.dataItem.item.selected_ans
                ? '#EA2A2A'
                : 'white',
            borderWidth: props.dataItem.item.selected_option ? 1.5 : 0.8,
            borderColor: props.dataItem.item.selected_option
              ? 'green'
              : Colors.grayColor,
          }}>
          <View style={{flex: 1, flexDirection: 'row'}}>
            <View style={{flex: 1}}>
              <Animatable.Text
                animation={
                  props.dataItem.item.selected_option ? 'bounceIn' : null
                }
                easing="ease-out"
                iterationCount={2}
                style={[
                  myStyle.textNormal,
                  {fontSize: 14, color: Colors.dark},
                ]}>
                <Animatable.Text
                  animation={
                    props.dataItem.item.selected_option ? 'bounceIn' : null
                  }
                  easing="ease-out"
                  iterationCount={2}
                  style={[myStyle.textBold, {fontSize: 14}]}>
                  {String.fromCharCode(65 + props.dataItem.index)}
                  {' :  '}
                </Animatable.Text>
                {props.dataItem.item.answer}
              </Animatable.Text>
            </View>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
              {props.dataItem.item.is_correct == 1 && (
                <Image
                  source={require('../../../assets/paid.png')}
                  style={{height: 20, width: 20}}
                  resizeMode={'contain'}
                />
              )}
              {props.dataItem.item.a_id == props.dataItem.item.selected_ans &&
              props.dataItem.item.is_correct != 1 ? (
                <Image
                  source={require('../../../assets/delete.png')}
                  style={{height: 15, width: 15, tintColor: Colors.whiteText}}
                  resizeMode={'contain'}
                />
              ) : null}
            </View>
          </View>
        </TouchableOpacity>
      ) : null}

      {/* ****************************  Image  Type  ******************************** */}

      {props.dataItem.item.a_type == 2 ? (
        <TouchableOpacity
          style={{
            justifyContent: 'space-between',
            // alignItems: 'center',
            paddingHorizontal: 20,
            paddingVertical: 10,
            marginTop: 10,
            borderRadius: 10,
            padding: 3,
            width: width / 2.2,
            height: width / 2.6,
          }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text style={[myStyle.textBold, {fontSize: 14}]}>
              {String.fromCharCode(65 + props.dataItem.index)}
              {' :  '}
            </Text>
            <View
              style={{
                padding: 3,
                borderWidth: 3,
                borderColor: props.dataItem.item.selected_option
                  ? '#6BB893'
                  : 'white',
                borderRadius: 10,
              }}>
              <ImageBackground
                imageStyle={{borderRadius: 10}}
                style={{width: width / 3, height: width / 4.4}}
                source={{uri: props.dataItem.item.image}}></ImageBackground>
            </View>
          </View>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default AnswerRow;
