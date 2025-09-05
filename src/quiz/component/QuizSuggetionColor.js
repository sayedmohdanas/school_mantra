import React, { Component } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../common/Colors';
import { myStyle } from '../../common/myStyle';


const QuizSuggetionColor = (props) => {
    return (
        <View style={{ marginTop: 20, flexDirection: 'row' }}>
            <View style={{ flexDirection: "row", alignItems: 'center', marginLeft: 10 }}>
                <View style={{ height: 13, width: 13, borderWidth: 1, borderColor: Colors.greenColor, backgroundColor: Colors.lightGreen, borderRadius: 4 }} />
                <Text style={[myStyle.textNormal, { fontSize: 14, marginLeft: 10 }]}>{"Correct"} </Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: 'center', marginLeft: 10 }}>
                <View style={{ height: 13, width: 13, backgroundColor: Colors.lightRed, borderWidth: 1, borderColor: Colors.red, borderRadius: 4 }} />
                <Text style={[myStyle.textNormal, { fontSize: 14, marginLeft: 10 }]}>{"Wrong"} </Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: 'center', marginLeft: 10 }}>
                <View style={{ height: 13, width: 13, backgroundColor: Colors.lightorange, borderWidth: 1, borderColor: Colors.orangeColor, borderRadius: 4 }} />
                <Text style={[myStyle.textNormal, { fontSize: 14, marginLeft: 10 }]}>{"Skip"} </Text>
            </View>
        </View>
    )
}


export default QuizSuggetionColor;
