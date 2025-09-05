import React, { Component } from 'react'
import { Dimensions, Image, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../common/Colors';
import { myStyle } from '../../common/myStyle';


const QuizHeader = (props) => {
    return (
        <View
            style={{
                elevation: 3, backgroundColor: Colors.whiteText,
                borderBottomRightRadius: 20, borderBottomLeftRadius: 20
            }} >
            <TouchableOpacity
                onPress={props.onBack}
                style={{ position: 'absolute', left: 0, padding: 15 }}
            >
                <Image
                    source={require('../../../assets/back.png')}
                    style={{ height: 17, width: 17, resizeMode: 'contain' }}
                />
            </TouchableOpacity>

            {
                props.title != false ?
                    <Text style={[myStyle.textBold, { fontSize: 16, paddingVertical: 10, textAlign: 'center' }]}>
                        {props.title}
                    </Text>
                    :
                    null
            }

            <View style={[{
                flexDirection: 'row',
                justifyContent: 'space-around',
                marginHorizontal: 20
            }, props.rowStyle]}>
                <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'Attempt : 0:20'} </Text>
                <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'Skip: 0'} </Text>
                {/* <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'Time: 30:00'} </Text> */}


            </View>
        </View>

    )
}

const { width, height } = Dimensions.get('window')
export default QuizHeader;
