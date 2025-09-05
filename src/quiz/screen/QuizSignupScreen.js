import { StackActions } from '@react-navigation/routers';
import React, { Component } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, SafeAreaView, StatusBar, Platform, FlatList, Dimensions } from 'react-native';
import TextInput from 'react-native-material-textinput'
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import Colors from '../../common/Colors';
import { debugLog } from '../../common/Constants';
import { myStyle } from '../../common/myStyle';
import { setPrefs } from '../../common/Prefs';
import { SignupHeader } from '../../components/SignupHeader';
import { setUserId } from '../../redux_store/actions/indexActions';
import { setEmailOtp, setSmsOtp } from '../../redux_store/actions/indexActionsJaswant';
import { hitSignUpApi } from '../../redux_store/actions/indexActionsJaswantApi';
import { setQuizStudentName } from '../../redux_store/actions/indexActionsQuiz';
import { setcnPass, setEmail, setMobile, setName, setPass, setShow, setShowCnPass, setShowCnPassTick, setShowPass, setShowPassTick } from '../../redux_store/actions/indexActionsRajpoot';
import QuizQualificationPopup from '../component/QuizQualificationPopup';


class QuizSignupScreen extends Component {
    constructor(props) {
        super(props)
        this.state = {
            isQuizQualificationPop: false,
            qualification_list: [
                { qualification: 'Mtech/Mca' },
                { qualification: 'Btech' },
                { qualification: 'Bca' },
                { qualification: 'Bsc(IT)' },
            ],
            quiz_qualification: 'Qualification',
        }
    }


    onChangeTextemail = (email) => {
        this.props.setEmail(email)
    }

    onChangeTextMobile = (mobile) => {
        this.props.setMobile(mobile)
    }
    onChangeTextPass = (password) => {
        this.props.setPass(password)
    }

    onChangeTextcnPass = (cnpassword) => {
        this.props.setcnPass(cnpassword)
    }

    _showpass = () => {
        this.props.setShowPass(!this.props.showpass)

    }

    _showcnpass = () => {
        this.props.setShowCnPass(!this.props.showcnpass)
    }



    onClickSignUp = () => {
        if (this.props.name == '' || this.props.email == '' || this.props.mobile == '' || this.state.quiz_qualification == '' || this.props.password == '') {
            alert('Please enter name ,email , mobile, qualification  and password');
            return;
        }

        const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        const pass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{5,})/;

        if (this.props.email === '') {
            alert('Enter Email')
        }

        if (reg.test(this.props.email) === false) {
            alert('Please Type a valid Email')
            return
        }

        if (this.props.mobile == '') {
            alert('Enter Mobile')
            return
        }

        if (this.state.quiz_qualification == '') {
            alert('Enter Qualifications')
            return
        }

        if (this.props.password == '') {
            alert('Enter the Password')
            return
        }

        if (this.props.password.length < 6) {
            alert('Password must be greater than 6 digit ')
            return
        }

        if (this.props.cnpassword == '') {
            alert('Enter Confirm Password')
            return
        }

        if (this.props.password !== this.props.cnpassword) {
            alert('Confirm Password does not matched ')
            return
        }
        if (this.props.mobile.length < 5) {
            alert('Please enter valid mobile ');
            return;
        }


        //  this._setUserInfo(_response)
        //  this._onPressGetOtp()

        //  setPrefs('email', this.props.email)
        //  setPrefs('user_signedup', '1')

        //  setPrefs('name', this.props.name)
        //  setPrefs('mobile', this.props.mobile)
        //  setPrefs('password', this.props.password)

        let param = {
            school: {
                name: this.props.name,
                email: this.props.email,
                password: this.props.password,
                phone: this.props.mobile,
                qualification: this.state.quiz_qualification,
                device_os: Platform.OS == "android" ? 'Android' : 'iOS',
                device_token: "7A0E4-517dsD-9D908-1EB3C9B8E749",
            }
        };

        this.props.hitSignUpApi(param).then((response) => {
            debugLog(param)
            let _response = response.school;
            if (_response.status == 1) {
                debugLog('signup details ooooooooooooooooooooooooooooooooooooooooooooooooooooooo')
                setPrefs('user_signup', '1')
                setPrefs('user_login', '1')
                setPrefs('login_info',JSON.stringify(_response.user_detail))

                debugLog(_response)
                // this._setUserInfo(_response)
                this.props.setUserId(_response.user_detail.student_id)
                this.props.setQuizStudentName(_response.user_detail.student_name)
                alert('user signup successfully')
                this.props.navigation.dispatch(
                    StackActions.replace('QuizDashboard'),
                )
            } else {
                alert(_response.msg);
            }
        });
    };

    componentDidMount() {
        var email_otp = Math.floor(10000 + Math.random() * 9000);
        this.props.setEmailOtp(email_otp)

        var sms_otp = Math.floor(10000 + Math.random() * 9000);
        this.props.setSmsOtp(sms_otp)



        setPrefs('email_otp', JSON.stringify(email_otp))
        setPrefs('sms_otp', JSON.stringify(sms_otp))

    }


    renderItem = (dataItem) => {
        return (
            <TouchableOpacity
                style={{
                    paddingVertical: 10,
                    margin: 5,
                    backgroundColor: "white", elevation: 5, borderRadius: 10
                }}
                onPress={() => {
                    this.setState({
                        quiz_qualification: dataItem.item.qualification,
                        isQuizQualificationPop: false
                    })
                }}
            >
                <Text style={{ marginHorizontal: 10,color:Colors.textColor }} >
                    {dataItem.item.qualification}
                </Text>
            </TouchableOpacity>
        )
    }


    render() {
        // debugLog(this.props.email_otp)
        // debugLog(this.props.sms_otp)

        return (
            <SafeAreaView style={{ backgroundColor: Colors.backgroundColor, }}>
                <StatusBar
                    hidden={false} />
                <View>
                    <ScrollView style={{ paddingHorizontal: 40, marginBottom: 50 }}>
                        <SignupHeader
                            navigation={this.props.navigation}
                            backpic={require('../../../assets/back.png')}
                            txtheading={'Create Account'}
                            txt={'Sign in with your data that you have\n entered during your registration'}
                        />

                        <View>
                            <View style={styles.view2}>
                                <TextInput
                                    label='Full Name'
                                    underlineHeight={1}
                                    value={this.props.name}
                                    underlineColor={Colors.backgroundColor}
                                    labelActiveColor={Colors.placeHolderColor}
                                    underlineActiveColor={Colors.textinputcolor}
                                    onChangeText={(txtName) => {
                                        this.props.setName(txtName)
                                        this.props.setShow(txtName)
                                    }}
                                />
                            </View>
                            <View style={styles.view5}>
                                <TextInput
                                    width={200}
                                    label='Email Address'
                                    value={this.props.email}
                                    underlineHeight={1}
                                    underlineColor={Colors.backgroundColor}
                                    labelActiveColor={Colors.placeHolderColor}
                                    underlineActiveColor={Colors.textinputcolor}
                                    onChangeText={(email) => {
                                        this.onChangeTextemail(email)
                                    }}
                                    // keyboardType='email-address'
                                />
                            </View>

                            <View style={styles.view5}>
                                <TextInput
                                    width={200}
                                    label='Mobile'
                                    maxLength={10}
                                    value={this.props.mobile}
                                    underlineHeight={1}
                                    underlineColor={Colors.backgroundColor}
                                    labelActiveColor={Colors.placeHolderColor}
                                    underlineActiveColor={Colors.textinputcolor}
                                    onChangeText={(mobile) => {
                                        this.onChangeTextMobile(mobile)
                                    }}
                                    // keyboardType='email-address'
                                    keyboardType="mobile"
                                />
                            </View>

                            <TouchableOpacity
                                onPress={() => this.setState({ isQuizQualificationPop: true })}
                                style={styles.view5}>

                                <TouchableOpacity
                                    style={{ color: Colors.placeHolderColor }}>
                                    <Text style={{ color: Colors.grayColor, fontWeight: '500', fontSize: 16 }}>
                                        {this.state.quiz_qualification}
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity

                                    onPress={() => this.setState({
                                        isQuizQualificationPop: true
                                    })}>
                                    <Image
                                        style={{ height: 14, width: 14 }}
                                        source={require('../../../assets/drop_on.png')}
                                    />
                                </TouchableOpacity>
                            </TouchableOpacity>


                            <View style={styles.view5}>

                                <TextInput
                                    width={150}
                                    label='Password'
                                    value={this.props.password}
                                    underlineHeight={1}
                                    underlineColor={Colors.backgroundColor}
                                    labelActiveColor={Colors.placeHolderColor}
                                    underlineActiveColor={Colors.textinputcolor}
                                    onChangeText={(password) => {
                                        this.onChangeTextPass(password)
                                        this.props.setShowPassTick(password)

                                    }}
                                    secureTextEntry={this.props.showpass}
                                    maxLength={15}
                                />
                                <TouchableOpacity onPress={() => this._showpass()}
                                    style={{ height: 56, width: 56, justifyContent: 'center', alignItems: 'flex-end' }}

                                >
                                    {
                                        this.props.password.length > 5 && this.props.showpasstick == this.props.showcnpasstick ?

                                            < Image
                                                style={{ height: 24, width: 24, }}
                                                source={require('../../../assets/tick.png')}
                                            />

                                            : this.props.showpass ?
                                                <Image
                                                    style={{ height: 20, width: 20, }}
                                                    source={require('../../../assets/show.png')}
                                                />
                                                : <Image
                                                    style={{ height: 20, width: 20, tintColor: 'gray' }}
                                                    source={require('../../../assets/passhide.png')}
                                                />
                                    }

                                </TouchableOpacity>
                            </View>
                            <View style={styles.view5}>

                                <TextInput
                                    width={150}
                                    label='Confirm Password'
                                    value={this.props.cnpassword}
                                    underlineHeight={1}
                                    underlineColor={Colors.backgroundColor}
                                    labelActiveColor={Colors.placeHolderColor}
                                    underlineActiveColor={Colors.textinputcolor}
                                    onChangeText={(cnpassword) => {
                                        this.onChangeTextcnPass(cnpassword)
                                        this.props.setShowCnPassTick(cnpassword)

                                    }}
                                    secureTextEntry={this.props.showcnpass}
                                    maxLength={15}

                                />
                                <TouchableOpacity onPress={() => this._showcnpass()}
                                    style={{ height: 56, width: 56, justifyContent: 'center', alignItems: 'flex-end' }}
                                >

                                    {
                                        this.props.showcnpass ?
                                            <Image
                                                style={{ height: 20, width: 20, tintColor: 'gray' }}
                                                source={require('../../../assets/show.png')}
                                            />
                                            : <Image
                                                style={{ height: 20, width: 20, tintColor: 'gray' }}
                                                source={require('../../../assets/passhide.png')}
                                            />
                                    }
                                </TouchableOpacity>
                            </View>
                            {
                                this.props.show !== '' ?
                                    <View style={{ marginTop: 30 }}>
                                        <TouchableOpacity style={styles.btn}
                                            onPress={() => {
                                                this.onClickSignUp()
                                            }}>
                                            <Text style={[myStyle.textBold, { color: Colors.whiteText, fontSize: 14 }]}>{'Signup'}</Text>
                                        </TouchableOpacity>

                                    </View>
                                    :
                                    <View style={{ marginTop: 40 }}>
                                        <TouchableOpacity style={styles.btn1}

                                        >
                                            <Text style={[myStyle.textBold, { color: Colors.grayColor, fontSize: 14 }]}>{'Sign up'}</Text>
                                        </TouchableOpacity>

                                    </View>


                            }

                            {/* <View style={{ marginTop: 30 }}>
                                <TouchableOpacity style={styles.btn}
                                    onPress={() => {
                                        this.onClickSignUp()
                                    }}>
                                    <Text style={[myStyle.textBold, { color: Colors.whiteText, fontSize: 14 }]}>{'Signup'}</Text>
                                </TouchableOpacity>

                            </View> */}

                        </View>


                        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 50, alignItems: 'center' }}>
                            <Text style={[myStyle.textNormal, { color: Colors.grayColor, fontSize: 12, }]}>{"Don't have an account? "}</Text>
                            <TouchableOpacity
                                onPress={() => this.props.navigation.navigate('QuizLoginScreen')}>
                                <Text style={[myStyle.textBold, { color: Colors.textColor, fontSize: 14 }]}>{' Login'}</Text>
                            </TouchableOpacity>
                        </View>




                    </ScrollView>
                    {this.state.isQuizQualificationPop ?
                        <View style={{
                            position: 'absolute',
                            width: Dimensions.get('window').width,
                            height: Dimensions.get('window').height,
                            backgroundColor: 'white'

                        }} >
                            <View>
                                <FlatList
                                    data={this.state.qualification_list}
                                    renderItem={this.renderItem}
                                    keyExtractor={(item, index) => 'key' + index}
                                />
                            </View>
                        </View>
                        :
                        null
                    }
                </View>
            </SafeAreaView>


        )
    }
}

const styles = StyleSheet.create({
    view2: {
        height: 56,
        width: '100%',
        borderRadius: 20,
        backgroundColor: Colors.textinputcolor,
        marginTop: 60,
        paddingLeft: 40,
        elevation: 1
    },
    view5: {
        height: 56,
        width: '100%',
        borderRadius: 20,
        backgroundColor: Colors.textinputcolor,
        marginTop: 15,
        paddingHorizontal: 40,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        elevation: 1

    },
    btn: {
        height: 56,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.blue,

        borderRadius: 20,
    },
    btn1: {
        height: 56,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.btncolor,

        borderRadius: 20,
    },
    view3: {
        height: 56,
        width: '100%',
        backgroundColor: Colors.backgroundColor,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 0.1,
        marginTop: 25,
        borderRadius: 30
    },
})

const mapStateToProps = (state) => {
    let rajpoot = state.indexReducerRajpoot;
    let jaswant = state.indexReducerJaswant;
    let common = state.indexReducer;

    return {
        name: rajpoot.name,
        email: rajpoot.email,
        mobile: rajpoot.mobile,
        password: rajpoot.password,
        cnpassword: rajpoot.cnpassword,
        showpass: rajpoot.showpass,
        showcnpass: rajpoot.showcnpass,
        show: rajpoot.show,
        showpasstick: rajpoot.showpasstick,
        showcnpasstick: rajpoot.showcnpasstick,

        email_otp: jaswant.email_otp,
        sms_otp: jaswant.sms_otp,
        user_id: common.user_id
    }
}

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({
        setName: (name) => setName(name),
        setEmail: (email) => setEmail(email),
        setMobile: (mobile) => setMobile(mobile),
        setPass: (password) => setPass(password),
        setcnPass: (cnpassword) => setcnPass(cnpassword),
        setShowPass: (showpass) => setShowPass(showpass),
        setShowCnPass: (showcnpass) => setShowCnPass(showcnpass),
        setShow: (show) => setShow(show),
        setShowPassTick: (showpasstick) => setShowPassTick(showpasstick),
        setShowCnPassTick: (showcnpasstick) => setShowCnPassTick(showcnpasstick),

        hitSignUpApi: (param) => hitSignUpApi(param),
        setEmailOtp: (param) => setEmailOtp(param),
        setSmsOtp: (param) => setSmsOtp(param),
        setUserId: (user_id) => setUserId(user_id),


        setQuizStudentName:(student_name)=>setQuizStudentName(student_name)



    }, dispatch)
}

export default connect(mapStateToProps, mapDispatchToProps)(QuizSignupScreen)