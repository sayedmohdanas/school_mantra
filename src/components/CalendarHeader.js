import React from 'react';
import { View, TouchableOpacity, Text, Image } from 'react-native';
import Colors from '../common/Colors';
import { myStyle } from '../common/myStyle';
import { UpperCase } from '../common/CommonFunction';
import { useSelector } from 'react-redux';

export const CalendarHeader = (props) => {
    const redux_data = useSelector((state) => state.indexReducer);
    return (
        <View style={[myStyle.myshadow, {
            backgroundColor: Colors.whiteText,
            borderBottomLeftRadius: 18,
            borderBottomRightRadius: 18,
            elevation: 2,
            paddingVertical: 5,
            zIndex: 90
        }]}>
            <View style={{ height: 30, flexDirection: "row" }}>
                {/* <View style={{position:"absolute"}}> */}
                <TouchableOpacity onPress={props.onPressBack} style={{ zIndex: 100, position: "absolute",padding:5 }}>
                    <Image
                        source={require('../../assets/back.png')}
                        style={{ height: 18, width: 18, resizeMode: 'contain', marginLeft: 20, marginTop: 10 }}
                    />
                </TouchableOpacity>
                {/* </View> */}
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                    <Text style={[myStyle.textBold, { color: Colors.dark, fontSize: 14 }]}>{UpperCase("Academic-Calendar")}</Text>
                    <Text style={{ fontSize: 11, color: "rgba(0,0,0,0.6)", paddingHorizontal: 5, fontWeight: "700" }}>{redux_data.students_details?.session_resp[0]?.session_year}</Text>
                    {/* <View style={{ position: "absolute", right: 10 }}>
                        <Text style={{ fontSize: 11, color: "rgba(0,0,0,0.6)", paddingHorizontal: 5, fontWeight: "700" }}>{redux_data.students_details?.session_resp[0]?.session_year}</Text>
                    </View> */}
                </View>
            </View>
            <View style={[{
                flexDirection: 'row',
                width: '60%',
                alignSelf: 'center',
                backgroundColor: Colors.whiteText,
                borderWidth: 1,
                borderRadius: 12,
                borderColor: Colors.lightGray,
                marginVertical: 12,
                borderWidth: 2,


            }]}>
                <TouchableOpacity
                    onPress={props.onPressAttendance}
                    style={{ flex: 1, alignItems: 'center', paddingVertical: 6, borderRadius: 12, justifyContent: 'center', paddingHorizontal: 10, backgroundColor: props.is_attendance ? Colors.blue : Colors.whiteText }}>
                    <Text style={[myStyle.textNormal, { color: props.is_attendance ? "white" : "black", fontSize: 13 }]}>{'Attendance'} </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={props.onPressHoliday}
                    style={{ flex: 1, alignItems: 'center', paddingVertical: 6, borderRadius: 12, justifyContent: 'center', backgroundColor: props.is_holiday ? Colors.blue : Colors.whiteText, paddingHorizontal: 15, }}>
                    <Text style={[myStyle.textNormal, { color: props.is_holiday ? "white" : "black", fontSize: 13 }]}>{'Activity'} </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
