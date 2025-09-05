import React from 'react'
import { Image, Text, TouchableOpacity, View, StyleSheet,} from 'react-native';
import Colors from '../common/Colors';
import { myStyle } from '../common/myStyle';
import { Staff_image, debugLog } from '../common/Constants';
import { formatIndianTimePeriod } from '../common/CommonFunction';

const TimeTableRow = (props) => {
    
    return (
        props.data_row.subject_id  == -1 ?
            <View style={[myStyle.myshadow2,{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginHorizontal: 20,
                backgroundColor: Colors.whiteText,
                borderRadius: 20,
                marginTop: 10,
                paddingHorizontal: 20,
                paddingVertical:12,
                marginBottom:6,
            }]}>
                <View>
                    <Text style={[myStyle.textBold, { fontSize: 14, color: Colors.textColor }]}>
                        {'Lunch Break'}
                    </Text>
                    <Text style={[myStyle.textNormal, { fontSize: 12, color: Colors.grayColor }]}>
                        {formatIndianTimePeriod(props.data_row.time_period.split("-")[0].replace(" ",""),props.data_row.time_period.split("-")[1].replace(" ",""))}
                    </Text>
                </View>
                <Image
                    source={require('../../assets/lunch_break.png')}
                    style={{ height: 39, width: 38 }}
                />
            </View>
            :
            <TouchableOpacity onPress={()=>{
                props.onPress(props?.data_row)
            }} style={[myStyle.myshadow,{
                // flex: 1,
                marginHorizontal: 20,
                backgroundColor: Colors.whiteText,
                borderRadius: 20,
                marginTop: 10,
                elevation: 2,
                marginVertical:5,
            }]}>
                <View style={{ height: 55, justifyContent: 'center', paddingHorizontal: 20, paddingVertical: 7 }}>
                    <Text style={[myStyle.textBold, { fontSize: 14, color: Colors.textColor }]}>{props?.data_row?.m_subject_table?.subject} </Text>
                    <Text style={[myStyle.textNormal, { fontSize: 12, marginTop: 5, color: Colors.grayColor }]}>{formatIndianTimePeriod(props.data_row.time_period.split("-")[0].replace(" ",""),props.data_row.time_period.split("-")[1].replace(" ",""))} </Text>

                </View>
                <View style={{ height: 1, width: '100%', backgroundColor: Colors.lightGray }} />
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5, justifyContent: 'space-between', paddingVertical: 7, paddingHorizontal: 14 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Image
                            style={{ height: 20, width: 20, borderRadius: 20,borderWidth:1,borderColor:Colors.placeHolderColor }}
                            source={{uri:Staff_image(props.db_name,props?.data_row?.m_subject_table?.teacher_subjects[0]?.staff?.id,props?.data_row?.m_subject_table?.teacher_subjects[0]?.staff?.profile_pic)}}
                            // Staff_image(this.props.students_details?.db_name.split(".")[0],dataItem.item.staff.id,props?.data_row?.m_subject_table?.teacher_subjects[0]?.staff?.profile_pic)
                        />
                        <Text style={[myStyle.textNormal, { fontSize: 12, color: Colors.grayColor, marginLeft: 5 }]}>{props?.data_row?.m_subject_table?.teacher_subjects[0]?.staff?.name} </Text>
                    </View>
                    {/* <Text style={[myStyle.textBold, { fontSize: 12, color: "#333333" }]}>{props.data_row.period_no} </Text> */}
                </View>
     </TouchableOpacity>

    )
}

const styles = StyleSheet.create({
    container: {
        height: 105,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flex: 1,
        marginHorizontal: 10,
        paddingHorizontal: 5,
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        marginTop: 18,

    },

});


export default TimeTableRow;