import React from 'react'
import { ActivityIndicator, Dimensions, Text, View } from 'react-native';
import Colors from '../common/Colors';
import { myStyle } from '../common/myStyle';
import { CustomeButtton } from './CustomeButton';


const QuizFinalSubmitPopUp = (props) => {

    const onContinueWithApp = () => {
        props.navigation.navigate('StudentDetailsScreen')
    }

    const ShowResult = () => {
        props.navigation.navigate('QuizResultScreen')

    }

    return (
        <View
            style={{
                flex: 1,
                justifyContent: 'center',
                backgroundColor: '#0003',
                elevation: 4,
                backgroundColor: 'white'
            }}>
            <View style={{
                paddingVertical: 20,
                borderRadius: 20,
                marginHorizontal: 20,
                justifyContent: 'center',
                paddingVertical: 29
            }}>

                <Text style={[myStyle.textNormal, { fontSize: 24, textAlign: 'center' }]}>{"Thanks for your participation you will get your result soon"}   </Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }} >

                    <CustomeButtton
                        onPress={onContinueWithApp}
                        title={'Continue With App'}
                        style={{
                            backgroundColor: Colors.blue,
                            height: 40,
                            marginVertical: 40, paddingHorizontal: 20, alignSelf: 'center'
                        }}
                        titleStyle={[myStyle.textBold, { color: 'white', fontSize: 14 }]}
                    >
                        {props.isLoading ? <ActivityIndicator style={{ marginLeft: 20 }} size="small" color="white" /> : null}
                    </CustomeButtton>




                    <CustomeButtton
                        onPress={ShowResult}
                        title={'Show Result'}
                        style={{
                            backgroundColor: Colors.blue,
                            height: 40,
                            marginVertical: 40, paddingHorizontal: 20, alignSelf: 'center'
                        }}
                        titleStyle={[myStyle.textBold, { color: 'white', fontSize: 14 }]}
                    />
                </View>




            </View>

        </View>
    )
}

const { width, height } = Dimensions.get('window')
export default QuizFinalSubmitPopUp;
