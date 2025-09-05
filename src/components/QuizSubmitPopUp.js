import React, { Component } from 'react'
import { ActivityIndicator, Dimensions, Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Colors from '../common/Colors';
import { myStyle } from '../common/myStyle';
import { CustomeButtton } from './CustomeButton';


const QuizSubmitPopUp = (props) => {
    return (
        <TouchableOpacity
            onPress={props.onPress}
            style={{
                height,
                width,
                position: 'absolute',
                justifyContent: 'center',
                backgroundColor: '#0003',
                elevation: 4
            }}>
            <View style={{
                backgroundColor: 'white',
                borderRadius: 20,
                marginHorizontal: 20,
                height: 200,
                justifyContent:'space-between',
                paddingTop: 20
            }}>

                <Text style={[myStyle.textBold, { color: Colors.textColor, textAlign: 'center', fontSize: 18 }]}>
                    {'You are about to finish your exam.'}
                </Text>

                <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end',  }} >

                    <CustomeButtton
                        onPress={props.onReviwAnswer}
                        title={'Review Answers'}
                        style={{
                            backgroundColor: Colors.blue,
                            height: 40,
                            marginVertical: 10, paddingHorizontal: 20, alignSelf: 'center',

                        }}
                        titleStyle={[myStyle.textBold, { color: 'white', fontSize: 14 }]}
                    >
                        {props.isLoading ? <ActivityIndicator style={{ marginLeft: 20 }} size="small" color="white" /> : null}
                    </CustomeButtton>

                    <CustomeButtton
                        onPress={props.onSubmitExam}
                        title={'Submit  &  Finish'}
                        style={{
                            backgroundColor: Colors.blue,
                            height: 40,
                            marginVertical: 10, paddingHorizontal: 20, alignSelf: 'center',
                        }}
                        titleStyle={[myStyle.textBold, { color: 'white', fontSize: 14 }]}

                    >
                        {props.isSubmitLoading ? <ActivityIndicator style={{ marginLeft: 20 }} size="small" color="white" /> : null}
                    </CustomeButtton>
                </View>

            </View>

        </TouchableOpacity >
    )
}

const { width, height } = Dimensions.get('window')
export default QuizSubmitPopUp;
