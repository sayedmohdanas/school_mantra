import React, { Component } from "react";
import { ScrollView, StyleSheet, Text, View, SafeAreaView, TouchableOpacity, Alert } from "react-native";
import TextInput from 'react-native-material-textinput'
import { myStyle } from "../common/myStyle";
import Colors from "../common/Colors";
import { LoginHeader } from "../components/LoginHeader";
import FooterComponent from "../components/FooterComponent";
import { CustomeButtton } from "../components/CustomeButtton";
import LoginInputField from "../components/LoginInputField";
class OtpInputScreen extends Component {
    constructor(props) {
        super(props)
        this.state = {
            otp: '' // State to store OTP input
        }
    }

    _validateOtp = async () => {
        if (this.state.otp.length !== 6) { // OTP validation
            Alert.alert('Please enter a valid 6-digit OTP')
            return
        }


        if (this.props.route.params?.Otp == this.state.otp) { // Successful OTP validation       
            // this.props.setOtp('')
            this.setState({ otp: '' })

            this.props.navigation.navigate('ChangePasswordScreen', { user_id: this.props.route.params?.user_id }) // Navigate to change password screen

        } else {
            Alert.alert("Invalid Input") // Show error message

        }
    }

    render() {

        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.container}>
                    <ScrollView style={styles.container}>
                        <View style={{ paddingHorizontal: 40, marginBottom: 50 }}>
                            <LoginHeader
                                navigation={this.props.navigation}
                                backpic={require('../../assets/back.png')}
                                txtheading={'Enter OTP'}
                                txt={"Enter the 6-digit OTP sent to your registered mobile number."}
                            />
                            {/* <View style={styles.view1}>
                                <TextInput
                                    label='Enter OTP'
                                    underlineHeight={1}
                                    underlineColor={Colors.textinputcolor}
                                    labelActiveColor={Colors.placeHolderColor}
                                    underlineActiveColor={Colors.textinputcolor}
                                    maxLength={6}
                                    keyboardType='numeric'
                                    onChangeText={(txt) => this.setState({ otp: txt })}
                                />
                            </View>
                            */}
                            <LoginInputField
                                placeholder="Enter OTP"
                                value={this.state.otp}
                                onChangeText={(txt) => this.setState({ otp: txt })}
                                keyboardType="numeric"
                                maxLength={6}
                                leftIcon={require('../../assets/pin.png')} // optional; fallback to pin.png if not available
                            />
                            <CustomeButtton
                                onPress={() => this._validateOtp()}

                                title="Verify OTP"
                                style={{ marginTop: 30 }}
                            />
                        </View>

                    </ScrollView>
                    <FooterComponent />

                </View>
            </SafeAreaView>
        )
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor
    },
    btn: {
        height: 56,
        width: '100%',
        // backgroundColor: Colors.btncolor,
        backgroundColor: 'red',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        marginTop: 20
    },
    view1: {
        height: 56,
        width: '100%',
        borderRadius: 20,
        backgroundColor: Colors.textinputcolor,
        paddingLeft: 40,
        marginTop: 60
    },
})

export default OtpInputScreen
