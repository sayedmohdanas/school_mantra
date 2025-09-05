import React from 'react'
import { Image, Text, View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import Colors from '../common/Colors';
import { myStyle } from '../common/myStyle';
import * as Animatable from 'react-native-animatable';

const TestOptionRow = (props) => {
    return (
        <View>

            {
                props.get_question.answer_img != '' ? props.dataItem.index == 0 ?
                    <Image
                        style={{
                            height: Dimensions.get('window').width - 100,
                            width: Dimensions.get('window').width - 10,
                            alignSelf: 'center',
                            resizeMode: 'contain'
                        }}
                        source={{ uri: props.get_question.answer_img }}
                    /> : null : null
            }


            {props.dataItem.item.a_type == 1 ?
                <TouchableOpacity
                    onPress={() => { props.onUpdateOption(props.dataItem.index, props.dataItem.item) }}
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        paddingHorizontal: 20,
                        paddingVertical: 15,
                        marginTop: 10,
                        borderRadius: 10,
                        backgroundColor: props.dataItem.item.selected_option ? '#E1F0E9' : 'white',
                        borderWidth: props.dataItem.item.selected_option ? 1.5 : 0.8,
                        borderColor: props.dataItem.item.selected_option ? "green" : Colors.grayColor

                    }} >
                    <Animatable.Text
                        animation={ props.dataItem.item.selected_option ? "bounceIn": null} easing="ease-out" iterationCount={2}
                        style={[myStyle.textNormal, { fontSize: 14, color: Colors.dark, }]} >
                        <Animatable.Text
                            animation= { props.dataItem.item.selected_option ? "bounceIn": null} easing="ease-out" iterationCount={2}
                            style={[myStyle.textBold, { fontSize: 14, }]} >
                            {String.fromCharCode(65 + props.dataItem.index)}{' :  '}
                        </Animatable.Text>
                        {props.dataItem.item.answer}
                    </Animatable.Text>

                    {props.dataItem.item.selected_option ? < Image
                        style={{ height: 24, width: 24, marginLeft: 20 }}
                        source={require('../../assets/currect.png')}
                    /> : null}


                </TouchableOpacity>
                : null}


            {/* ****************************  Image  Type  ******************************** */}

            {props.dataItem.item.a_type == 2 ?
                <TouchableOpacity
                    onPress={() => { props.onUpdateOption(props.dataItem.index, props.dataItem.item) }}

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

                    }} >
                    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }} >
                        <Text style={[myStyle.textBold, { fontSize: 14 }]} >
                            {String.fromCharCode(65 + props.dataItem.index)}{' :  '}
                        </Text>
                        <View style={{
                            padding: 3,
                            borderWidth: 3,
                            borderColor: props.dataItem.item.selected_option ? '#6BB893' : 'white',
                            borderRadius: 10,
                        }} >
                            <ImageBackground
                                imageStyle={{ borderRadius: 10, }}
                                style={{ width: width / 3, height: width / 4.4, }}
                                source={{ uri: props.dataItem.item.image }}
                            >

                                {props.get_question.prev_a_id == props.dataItem.item.a_id || props.dataItem.item.selected_option ? < Image
                                    style={{ height: 24, width: 24, marginLeft: 20 }}
                                    source={require('../../assets/currect.png')}
                                /> : null}



                            </ImageBackground>
                        </View>

                    </View>

                </TouchableOpacity>
                : null}

        </View>
    )
}

export default TestOptionRow;