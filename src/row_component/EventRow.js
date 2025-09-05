import React from 'react';
import { View, TouchableOpacity, Text, Image } from 'react-native';
import Colors from '../common/Colors';
import { myStyle } from '../common/myStyle';
import { convertToAMPM, monthNamesShort } from '../common/Constants';
export const    EventRow = (props) => {
    return (
       
            <TouchableOpacity
                onPress={() => props.onPress(props.data_row)}
                style={[myStyle.myshadow,{
                    paddingVertical: 10,
                    marginTop: 14,
                    elevation: 2,
                    marginHorizontal: 15,
                    borderRadius: 20,
                    backgroundColor: Colors.whiteText,
                    paddingHorizontal: 15
                }]}>


                <View style={{ flexDirection: 'row', alignItems: 'center' }} >
                    <View style={{ paddingHorizontal: 18, paddingVertical: 12, backgroundColor: Colors.blue, borderRadius: 23 }}>
                        <Text style={[myStyle.textBold, { fontSize: 16, color: Colors.whiteText }]}>{monthNamesShort[new Date(props.data_row.event_date).getMonth()]} </Text>
                        <Text style={[myStyle.textBold, { fontSize: 20, textAlign: 'center', color: Colors.whiteText }]}>{new Date(props.data_row.event_date).getDate()-1} </Text>
                    </View>

                    <View style={{ paddingLeft: 13, marginLeft: 7 }} >
                        <Text style={[myStyle.textBold, { fontSize: 15, color: Colors.textDarkColor, marginLeft: 2, }]}> {props.data_row.title} </Text>
                        <Text style={[myStyle.textNormal, { color: Colors.grayColor, fontSize: 12, marginVertical: 3, marginLeft: 2, alignSelf: 'baseline', paddingHorizontal: 5 }]}>{convertToAMPM(props.data_row?.event_time)}</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', }} >
                            <Image
                                style={{ height: 12, width: 12, resizeMode: 'contain', marginLeft: 7 }}
                                source={require('../../assets/location_red.png')}
                            />
                            <Text style={[myStyle.textNormal, { color: Colors.grayColor, fontSize: 12 }]}> {props.data_row.location} </Text>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>

    )
}