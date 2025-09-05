import React, { Component } from 'react'
import { Dimensions, Image, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../common/Colors';
import { myStyle } from '../common/myStyle';


const InternetNotConnectedPupup = (props) => {
    return (
        <View style={{
            width, height,
            position: "absolute",
            backgroundColor: "#0006",
            elevation: 2, zIndex: 1
        }} >

            <View style={{
                flex: 1,
                backgroundColor: "white",
                marginHorizontal: 50,
                marginVertical: 300,
                borderRadius: 10,
                alignItems: 'center',
                justifyContent: "center"
            }} >
                <Text style={[myStyle.textNormal, { marginBottom:20}]} >{"Please check your internet."}</Text>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }} >
                    <Image
                        source={require('../../assets/net.png')}
                        style={{ height: 50, width: 50 }}
                    />

                    <Text style={[myStyle.textNormal, { marginHorizontal: 30 }]} >{"OR"}</Text>

                    <Image
                        source={require('../../assets/wifi.png')}
                        style={{ height: 50, width: 50 }}
                    />
                </View>

                <TouchableOpacity 
                onPress={props.onOk}
                style={{
                    position: 'absolute', bottom: 15, right: 15, backgroundColor: Colors.skyBlue,
                    paddingHorizontal: 5, borderRadius: 5
                }} >
                    <Text style={[myStyle.textNormal, { color: Colors.whiteText }]} >{"OK"}</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}

const { width, height } = Dimensions.get('window')


export default InternetNotConnectedPupup;
