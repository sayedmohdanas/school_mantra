import React from 'react'
import { Image, Text, TouchableOpacity, View, StyleSheet} from 'react-native';
import Colors from '../../common/Colors';
import { myStyle } from '../../common/myStyle';
import CustomMoreText from '../component/CustomMoreText';
const ELearningSyllabusList_Row = (props) => {    
    return (
        <TouchableOpacity
            onPress={ props.onPress}
            style={[myStyle.myshadow2,styles.container]}>
            <View style={{
                flexDirection:'row',
                flex:1,
                alignItems:'center',
                justifyContent:'space-between'}}>
                <View>
                    <Text style={[myStyle.textBold,{fontSize:14}]}>
                        {props.dataRow[1].chapter_name}
                    </Text>
                    <CustomMoreText text={props.dataRow[1].chapter_desc} numberOfLines={1}/>
                </View>
                <View>
                <View
                 style={{paddingLeft:3}}
                 >
                        <Image
                            style={{ height: 15, width: 15, resizeMode: 'contain' }}
                            source={require('../../../assets/next_button.png')}
                        />
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor:Colors.whiteText,
        paddingVertical:14,
        paddingHorizontal:20,
        flex:1,
        marginHorizontal:16,
        marginVertical:6,
        borderRadius:20,
    },

});


export default ELearningSyllabusList_Row;