import React, { Component, useState } from 'react'
import { ActivityIndicator, Dimensions, FlatList, Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Colors from '../../common/Colors';
import { myStyle } from '../../common/myStyle';
import { CustomeButtton } from '../../components/CustomeButtton';


const QuizQualificationPopup = (props) => {

    // renderItem=(dataItem)=>{
    //     <TouchableOpacity onPressQualification={()=>dataItem.item.qualification}>
    //         <Text>
    //             {dataItem.item.qualification}
    //         </Text>
    //     </TouchableOpacity>
    // }

    return (
        <TouchableOpacity
            onPress={props.onPress}
            style={{
                height,
                width,
                position: 'absolute',
                justifyContent: 'center',
                // backgroundColor: '#0003',
                elevation: 4
            }}>
            <View style={{
                backgroundColor: Colors.backgroundColor,
                paddingVertical: 8,
                borderRadius: 5,
                marginHorizontal: 20,
                paddingHorizontal: 15,
                justifyContent: 'center',
                top: 160,
                elevation: 8
            }}>

                <TouchableOpacity>
                    <Text style={[myStyle.textNormal, { fontSize: 14, }]}>{'Mtech'} </Text>
                </TouchableOpacity>

                <TouchableOpacity>

                </TouchableOpacity>
                <Text style={[myStyle.textNormal, { fontSize: 14, marginTop: 8 }]}>{'Btech'} </Text>
                <TouchableOpacity>

                </TouchableOpacity>
                <Text style={[myStyle.textNormal, { fontSize: 14, marginTop: 8 }]}>{'Bca'} </Text>

                <TouchableOpacity>
                    <Text style={[myStyle.textNormal, { fontSize: 14, marginTop: 8 }]}>{'Bsc(IT)'} </Text>

                </TouchableOpacity>

                {/* <FlatList
                  data={this.props.qualification_list}
                  renderItem={renderItem}
                  keyExtractor={(item, index) => 'key' + index}
                /> */}

            </View>

        </TouchableOpacity >
    )
}

const { width, height } = Dimensions.get('window')
export default QuizQualificationPopup;
