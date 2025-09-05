import React, { Component } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { myStyle } from '../../common/myStyle';


const QuizComplexityComponent = (props) => {
    return (
        <View style={{ flexDirection: 'row', marginTop: 10 }}>

            {props.complexity_type == 1 ?
                <TouchableOpacity
                    onPress={() => props.onPressSimple()}
                    style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity
                        onPress={() => props.onPressSimple()}
                        style={{ padding: 2, marginRight: 7, borderRadius: 100, borderWidth: 1, borderColor: "gray" }}>
                        <TouchableOpacity style={{ height: 10, width: 10, borderRadius: 100, backgroundColor: props.on_simple ? '#6BB893' : 'white' }} />
                    </TouchableOpacity>
                    <Text style={[myStyle.textNormal, { fontSize: 14 }]}>{'Simple'} </Text>
                </TouchableOpacity>
                : null}

            {props.complexity_type == 2 ?
                <TouchableOpacity
                    onPress={() => props.onPressModerate()}
                    style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginLeft: 20 }}>
                    <TouchableOpacity
                        onPress={() => props.onPressModerate()}
                        style={{ padding: 2, marginRight: 7, borderRadius: 100, borderWidth: 1, borderColor: "gray" }}>
                        <View style={{ height: 10, width: 10, borderRadius: 100, backgroundColor: props.on_moderate ? '#6BB893' : 'white' }} />
                    </TouchableOpacity>
                    <Text style={[myStyle.textNormal, { fontSize: 14 }]}>{'Moderate'} </Text>
                </TouchableOpacity>
                : null}

            {props.complexity_type == 3 ?
                <TouchableOpacity
                    onPress={() => props.onPressHard()}
                    style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginLeft: 20 }}>
                    <TouchableOpacity
                        onPress={() => props.onPressHard()}
                        style={{ padding: 2, marginRight: 7, borderRadius: 100, borderWidth: 1, borderColor: "gray" }}>
                        <View style={{ height: 10, width: 10, borderRadius: 100, backgroundColor: props.on_hard ? '#6BB893' : 'white' }} />
                    </TouchableOpacity>
                    <Text style={[myStyle.textNormal, { fontSize: 14 }]}>{'Hard'} </Text>
                </TouchableOpacity>
                : null}

        </View>
    )
}


export default QuizComplexityComponent;
