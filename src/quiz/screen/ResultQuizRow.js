import React from 'react';
import {Image, Text, View, StyleSheet} from 'react-native';
import {debugLog} from '../../common/Constants';
import {myStyle} from '../../common/myStyle';
const AnswerQuizRow = props => {
  return (
    <View>
      {props.get_question &&
      props.get_question[0] &&
      props.get_question[0].q_type == 1 ? (
        <Text
          style={[
            myStyle.textNormal,
            {fontSize: 14, marginTop: 15, marginBottom: 20},
          ]}>
          <Text style={[myStyle.textBold, {fontSize: 16}]}>
            {' '}
            {'Q :'}
            {props.get_question[0].q_id}
          </Text>
          {'' + ''} {props.get_question[0].question}
        </Text>
      ) : null}

      {props.get_question &&
      props.get_question[0] &&
      props.get_question.q_type == 2 ? (
        <View style={{flexDirection: 'row'}}>
          <Text style={[myStyle.textBold, {fontSize: 16}]}>
            {' '}
            {'Q :'}
            {props.quiz_attempt_index}
          </Text>
          <Image
            style={{resizeMode: 'contain', height: 200, width: '90%'}}
            source={{uri: props.get_question.question}}
          />
        </View>
      ) : null}
    </View>
  );
};

export default AnswerQuizRow;
