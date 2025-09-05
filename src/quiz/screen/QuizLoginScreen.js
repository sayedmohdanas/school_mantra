import React, { Component } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View, SafeAreaView, StatusBar, Platform } from "react-native";
import TextInput from 'react-native-material-textinput'
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { StackActions } from "@react-navigation/routers";
import { myStyle } from "../../common/myStyle";
import Colors from "../../common/Colors";
import MyInput from "../../components/MyInput";
import { CustomeButtton } from "../../components/CustomeButtton";
import { debugLog } from "../../common/Constants";
import { getPrefs, setPrefs } from "../../common/Prefs";
import { LoginHeader } from "../../components/LoginHeader";
import { setMobile, setPass, setShowPass } from "../../redux_store/actions/indexActionsRajpoot";
import { hitLoginApi } from "../../redux_store/actions/indexActionsJaswantApi";
import { setQuizStudentName } from "../../redux_store/actions/indexActionsQuiz";

class QuizLoginScreen extends Component {
    constructor(props) {
        super(props)
    }

    onChangeTextPass = (password) => {
        this.props.setPass(password)
    }

    showPassword = () => {
        this.props.setShowPass(!this.props.showpass)
    }

    _validation = () => {
        // const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        const pass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{5,})/;
        this.props.navigation.navigate('DashboardScreen')


    }

    componentDidMount() {
    }



    onClickLogin = () => {
        if (this.props.mobile == '' || this.props.password == '') {
            alert('Please enter email and password');
            return;
        }

        if (this.props.mobile.length < 5) {
            alert('Please enter valid mobile ');
            return;
        }

        let param = {
            school: {
                email: this.props.mobile,
                password: this.props.password,
                device_os: Platform.OS == "android" ? 'Android' : 'iOS',
                device_token: "7A0E4-517dsD-9D908-1EB3C9B8E749",
                login_via: "2",
            }
        };
        debugLog(param)
        this.props.hitLoginApi(param).then((response) => {
            let _response = response.school;
            if (_response.status == 1) {
                debugLog(_response)
                // this._setUserInfo(_response)
                this.props.setQuizStudentName(_response.student_detail.student_name)
                setPrefs('user_login', '1')
                setPrefs('login_info',JSON.stringify(_response.student_detail))

                this.props.navigation.dispatch(
                    StackActions.replace('QuizDashboard'),
                )
            } else {
                alert(_response.msg);
            }
        });
    }

    onSignUp = () => {
        // getPrefs('user_signedup').then((value => {

        //     if (value !== null && value == '1') {
        //         this.props.navigation.navigate('QuizDashboard')

        //     } else {
        //         this.props.navigation.navigate('QuizSignupScreen')
        //     }
        // }))

        this.props.navigation.navigate('QuizSignupScreen')

    }

    render() {
        return (
            <SafeAreaView style={styles.container}>
                <StatusBar
                    hidden={false} />
                <View style={styles.container}>
                    <ScrollView style={styles.container}>
                        <View style={{ paddingHorizontal: 40 }}>
                            <LoginHeader
                                navigation={this.props.navigation}
                                backpic={require('../../../assets/back.png')}
                                txtheading={'Login'}
                                txt={'Sign in with your data that you have\nentered during your registration'}
                            />

                            <MyInput
                                label='Enter Mobile Number / Email'
                                value={this.props.mobile}
                                onChangeText={(mobile) => { this.props.setMobile(mobile) }}
                                keyboardType='email-address'
                                maxLength={this.props.mobile.match(/^\d/) ? 10 : 35}
                                style={{ marginTop: 120 }}
                            />

                            <MyInput
                                type='password'
                                label='Your Password'
                                value={this.props.password}
                                onChangeText={(password) => { this.onChangeTextPass(password) }}
                                keyboardType='email-address'
                                maxLength={15}
                                // secureTextEntry={this.props.showpass}
                                secureTextEntry={true}
                                onPress={() => this.showPassword()}
                                showpass={this.props.showpass}
                                style={{ marginTop: 20, alignItems: 'center' }}
                            />

                            <CustomeButtton
                                onPress={() => { this.onClickLogin() }}
                                title='Login'
                                style={{ marginTop: 30 }}
                            />


                            <TouchableOpacity style={{ marginTop: 20, alignItems: 'center', }}
                                onPress={() => this.props.navigation.navigate('ForgotPasswordScreen')}
                            >
                                <Text style={[myStyle.textBold, { color: Colors.grayColor, fontSize: 12 }]}>{'Forgot Password?'}</Text>
                            </TouchableOpacity>

                            <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 60 }}>
                                <Text style={[myStyle.textNormal, { color: Colors.grayColor, fontSize: 12 }]}>{"Don't have an account?"}</Text>
                                <TouchableOpacity onPress={() => this.onSignUp()}>
                                    <Text style={[myStyle.textBold, { color: Colors.signuptextcolor, fontSize: 12 }]}>{' Sign up'}</Text>
                                </TouchableOpacity>
                            </View>

                        </View>







                    </ScrollView>
                </View>
            </SafeAreaView>

        )
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1, backgroundColor: Colors.backgroundColor
    },

    view2: {
        height: 50,
        borderRadius: 20,
        backgroundColor: Colors.textinputcolor,
        marginTop: 120,
        paddingLeft: 40,
        elevation: 1

    },

    btn: {
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.blue,
        marginTop: 30,
        borderRadius: 20,
    }
})



const mapStateToProps = (state) => {
    let common = state.indexReducer;
    let rajpoot = state.indexReducerRajpoot;

    return {
        is_loading: common.is_loading,
        mobile: rajpoot.mobile,
        password: rajpoot.password,
        showpass: rajpoot.showpass
    }
}

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({
        setMobile: (mobile) => setMobile(mobile),

        setPass: (password) => setPass(password),
        setShowPass: (showpass) => setShowPass(showpass),
        hitLoginApi: (param) => hitLoginApi(param),
        setQuizStudentName:(name)=>setQuizStudentName(name)
    }, dispatch)
}


export default connect(mapStateToProps, mapDispatchToProps)(QuizLoginScreen)