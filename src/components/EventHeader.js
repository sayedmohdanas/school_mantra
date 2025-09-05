import React from 'react';
import { View, TouchableOpacity, Text, Image } from 'react-native';
import Colors from '../common/Colors';
import { myStyle } from '../common/myStyle';
import { useSelector } from 'react-redux';
export const EventHeader = (props) => {
    const redux_data = useSelector((state) => state.indexReducer);
    return (
        <View style={[myStyle.myshadow,{
            backgroundColor: Colors.whiteText,
            borderBottomLeftRadius: 18,
            borderBottomRightRadius: 18,
            elevation: 2,
            paddingVertical: 4

        }]}>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                <TouchableOpacity style={{position:"absolute",left:6}} onPress={props.onPressBack}               >
                    <Image
                        source={require('../../assets/back.png')}
                        style={{ height: 18, width: 18, resizeMode: 'contain', marginLeft: 20, marginTop: 10 }}
                    />
                </TouchableOpacity>

                <Text style={[myStyle.textBold, { color: Colors.textDarkColor, fontSize: 16, marginLeft: 10 }]}>{props.title}</Text>
                {/* <Text style={[myStyle.textBold, { color: Colors.textDarkColor, fontSize: 12, marginLeft: 1 }]}>{" ("+redux_data.students_details?.session_resp[0]?.session_year+")"}</Text> */}
                <View style={{position:"absolute",right:14}}>
      <Text style={[myStyle.textBold, { color: "rgba(0,0,0,0.7)", fontSize: 11, marginLeft: 10 }]}>{redux_data.students_details?.session_resp[0]?.session_year}</Text>
              </View>
                {/* <Image
                    source={require('../../assets/student2.png')}
                    style={{ height: 28, width: 28, borderRadius: 12,marginRight:25 }}
                /> */}
            </View>

            <TouchableOpacity>
                <Image

                />
            </TouchableOpacity>

            <View style={{
                flexDirection: 'row',
                width: '60%',
                alignSelf: 'center',
                backgroundColor: Colors.whiteText,
                borderWidth: 1,
                borderRadius: 12,
                borderColor: Colors.lightGray,
                marginTop: 18,
                marginBottom: 20
            }}>
                <TouchableOpacity
                    onPress={props.onPressUpcoming}
                    style={{ flex: 1, alignItems: 'center', paddingVertical: 6, borderRadius: 12, justifyContent: 'center', paddingHorizontal: 10, backgroundColor: props.is_upcoming ? Colors.blue : Colors.whiteText }}>
                    <Text style={[myStyle.textNormal, { color: props.is_upcoming ? "white" : "black", fontSize: 13 }]}>{'Upcoming'} </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={props.onPressPast}
                    style={{ flex: 1, alignItems: 'center', paddingVertical: 6, borderRadius: 12, justifyContent: 'center', backgroundColor: props.is_past ? Colors.blue : Colors.whiteText, paddingHorizontal: 15, }}>
                    <Text style={[myStyle.textNormal, { color: props.is_past ? "white" : "black", fontSize: 13 }]}>{'Past'} </Text>
                </TouchableOpacity>


            </View>
        </View>
    )
}
