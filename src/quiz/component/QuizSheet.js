import React, { Component } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { myStyle } from '../../common/myStyle';


const QuizSheet = (props) => {
    return (
        <View style={[{ flexDirection: "row", marginTop: 120 },props.style]}>
            <View style={{ flexDirection: "row", alignItems: 'center', marginLeft: 10 }}>
                <View style={{ height: 13, width: 13, backgroundColor: "#F6A21E", borderRadius: 4 }} />
                <Text style={[myStyle.textBold, { fontSize: 12, marginLeft: 10 }]}>{"Skip"} </Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: 'center', marginLeft: 10 }}>
                <View style={{ height: 13, width: 13, backgroundColor: "#3DC13A", borderRadius: 4 }} />
                <Text style={[myStyle.textBold, { fontSize: 12, marginLeft: 10 }]}>{"Attempt"} </Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: 'center', marginLeft: 10 }}>
                <View style={{ height: 13, width: 13, backgroundColor: "#E9EDF8", borderRadius: 4 }} />
                <Text style={[myStyle.textBold, { fontSize: 12, marginLeft: 10 }]}>{"Not Attempt"} </Text>
            </View>
        </View>
    )
}


export default QuizSheet;
