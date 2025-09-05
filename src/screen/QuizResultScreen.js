import React, { Component } from "react";
import { View, Image, Text, ImageBackground, StyleSheet, SafeAreaView, StatusBar, KeyboardAvoidingView, Platform, Keyboard, TouchableWithoutFeedback, TouchableOpacity, FlatList } from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../common/Colors";
import { myStyle } from "../common/myStyle";
import { setQuizResultList } from "../redux_store/actions/indexActionAkshita";
import { setAttemptQuiz, setIsLoadingReview, setIsSubmit, setQuestionsList, setSkipedQuiz } from "../redux_store/actions/indexActionsJaswant";

class QuizResultScreen extends Component {
    constructor(props) {
        super(props)
        this.state = {
            isPopUp: false,

        }
    }

    setIsPopUp = () => {
        this.setState({ isPopUp: !this.state.isPopUp })
    }
    onPressBack = () => {
        this.props.navigation.goBack()
    }

    onRightMark = () => {
        // this.props.navigation.navigate('QuizSolutionListScreen')
        // this.props.navigation.navigate('QuizSheetScreen')
    }

    onResultRow = () => {
        this.props.setIsLoadingReview(true)
        this.setState({ isLoadingFirstTime: false })
        var myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        var raw = JSON.stringify({
            session_id: this.props.quiz_session
        });

        var requestOptions = {
            method: 'POST',
            headers: myHeaders,
            body: raw,
            redirect: 'follow'
        };

        fetch("http://35.159.9.64:5512/api/get_question_list", requestOptions)
            .then(response => response.json())
            .then(result => {
                debugLog(result)
                this.props.setQuestionsList(result)
                this.props.setIsLoadingReview(false)
                this.props.setSkipedQuiz(this.state.skiped)
                this.props.setAttemptQuiz(this.state.attempt)
                this.props.setIsSubmit(false)
                this.setState({ isQuizSheet: true })
                // this.props.navigation.navigate('QuizSheetScreen')
            })
            .catch(error => {
                this.props.setIsLoadingReview(false)
                alert(error)
            });
    }

    _renderItem = () => {
        return (
            <View style={myStyle.myshadow}>
                <View style={{
                    backgroundColor: 'white',
                    elevation: 3,
                    paddingVertical: 10,
                    borderRadius: 20,
                    paddingHorizontal: 10,
                    marginHorizontal: 12,
                    marginTop: 22
                }}
                >
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Image
                                style={{ height: 32, width: 32, marginRight: 10 }}
                                source={require('../../assets/win.png')}
                            />
                            <Text style={[myStyle.textBold, { fontSize: 16 }]}>{`Current Rank `} </Text>
                        </View>

                        <View style={{
                            height: 28,
                            width: 28,
                            // backgroundColor: "#F2994A",
                            backgroundColor: '#ffcf46',
                            borderWidth: 1,
                            // borderColor: "#9A7237",
                            borderRadius: 100,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderColor: `rgba(167, 126, 57, 255)`

                        }}>
                            <Text style={[myStyle.textNormal, { fontSize: 14, marginLeft: 2,  color: `rgba(167, 126, 57, 255)` }]}>{this.props.quizResultList.current_rank} </Text>

                        </View>

                    </View>

                    <View style={{ width: '95%', marginVertical: 14, borderWidth: 1, borderColor: Colors.lightGray, alignSelf: 'center' }} />
                    <View style={{ flexDirection: 'row', marginHorizontal: 12, alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text style={[myStyle.textNormal, { fontSize: 14 }]}>{`Attempt `} </Text>
                        <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'28/'} {this.props.exam_info.max_marks} </Text>
                    </View>

                    <TouchableOpacity
                        // onPress={() => this.onResultRow()}
                        style={{
                            flexDirection: 'row',
                            marginTop: 20,
                            justifyContent: 'space-around',
                            alignItems: 'center',
                            marginBottom: 10
                        }}>

                        <View style={{ flex: 1, height: 95, borderRadius: 20, margin: 10, borderWidth: 1, borderColor: Colors.orangeColor, alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={[myStyle.textBold, { fontSize: 16 }]}>{this.props.quizResultList.skip} </Text>
                            <Text style={[myStyle.textNormal, { fontSize: 13,color:Colors.grayColor }]}>{"Skip"} </Text>
                        </View>

                        <View style={{ flex: 1, height: 95, borderRadius: 20, margin: 10, borderWidth: 1, borderColor: Colors.red, alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={[myStyle.textBold, { fontSize: 16 }]}>{this.props.quizResultList.wrong} </Text>
                            <Text style={[myStyle.textNormal, { fontSize: 13,color:Colors.grayColor }]}>{"wrong"} </Text>
                        </View>

                        <View style={{ flex: 1, height: 95, borderRadius: 20, margin: 10, borderWidth: 1, borderColor: Colors.greenColor, alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={[myStyle.textBold, { fontSize: 16 }]}>{this.props.quizResultList.percentage} </Text>
                            <Text style={[myStyle.textNormal, { fontSize: 13,color:Colors.grayColor }]}>{"Percentage"} </Text>
                        </View>

                    </TouchableOpacity>

                </View>

                <View style={{
                    backgroundColor: Colors.blue,
                    marginHorizontal: 12,
                    paddingLeft: 20,
                    paddingVertical: 20,
                    paddingTop: 40,
                    marginTop: -20,
                    borderBottomLeftRadius: 20,
                    borderBottomRightRadius: 20,
                    // elevation:10
                }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View>
                            <Text style={[myStyle.textNormal, { fontSize: 12, color: "#7983DF" }]}>{"Remark"} </Text>
                            <Text style={[myStyle.textNormal, { fontSize: 18, color: Colors.whiteText }]}>{this.props.quizResultList.remark} </Text>

                        </View>
                        <Image
                            style={{ height: 40, width: 40, marginRight: 10 }}
                            source={require('../../assets/spark.png')}
                        />
                    </View>



                </View>
            </View>
        )
    }



    render() {

        return (

            <SafeAreaView style={myStyle.container} >
                <View style={myStyle.container}>

                    {/* **************************************header*********************************************** */}
                    <View style={{
                        borderBottomRightRadius: 18,
                        borderBottomLeftRadius: 18,
                        backgroundColor: 'white',
                        elevation: 1,
                        paddingVertical: 12,
                        paddingBottom: 20
                    }}>
                        <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                        }}>
                            <TouchableOpacity
                                onPress={() => this.onPressBack()}
                            >
                                <Image
                                    style={{ height: 17, width: 17, marginLeft: 20, resizeMode: 'contain' }}
                                    source={require('../../assets/back.png')}
                                />
                            </TouchableOpacity>
                            <Text style={[myStyle.textBold, { fontSize: 14,  }]}>{'English Quiz'} </Text>
                            <TouchableOpacity onPress={() => this.onRightMark()}>
                                <Image
                                    style={{ height: 17, width: 17, marginRight: 10 }}
                                    source={require('../../assets/right_mark.png')}
                                />
                            </TouchableOpacity>
                        </View>
                        <Text style={[myStyle.textBold, { fontSize: 14, textAlign: 'center', marginTop: 10 }]}>{"Result - 2021"} </Text>

                    </View>


                    {this._renderItem()}

                    {/* 
                    <View style={{
                        backgroundColor: 'white',
                        paddingVertical: 20,
                        paddingHorizontal: 10,
                        elevation: 4,
                        height: 200,
                        marginHorizontal: 15, marginTop: 16,
                        borderRadius: 20
                    }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <View style={{ flexDirection: 'row' }}>
                                <Image
                                    style={{ height: 25, width: 25 }}
                                    source={require('../../assets/win.png')}
                                />

                                <Text style={[myStyle.textBold, { marginLeft: 15, color: Colors.textDarkColor }]}>
                                    {'Current Rank'}
                                </Text>
                            </View>

                            <View style={{
                                backgroundColor: "#ffcf46",
                                height: 30,
                                width: 30,
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: 100,
                                borderColor: '#ecac48'
                            }}>
                                <Text style={[myStyle.textNormal, {
                                    color: `rgba(167, 126, 57, 255)`, fontSize: 20
                                }]}>
                                    {this.props.quizResultList.current_rank}
                                </Text>

                            </View>
                        </View>

                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', marginTop: 25 }}>
                            <View style={{flex:1,height:95, borderWidth: 2, borderRadius: 20, paddingVertical: 8, paddingHorizontal: 12, borderColor: '#a77e39',marginHorizontal:7, justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={[myStyle.textBold, {   color: Colors.textDarkColor, fontSize: 16 }]}>
                                    {'2'}
                                </Text>
                                <Text style={[myStyle.textNormal, {
                                    color: Colors.grayColor, fontSize: 14
                                }]}>
                                    {'Skip'}
                                </Text>
                            </View>

                            <View style={{flex:1,height:95, borderWidth: 2, borderRadius: 20, paddingVertical: 8, paddingHorizontal: 12, borderColor: '#a77e39',marginHorizontal:7, justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={[myStyle.textBold, {
                                    color: Colors.textDarkColor, fontSize: 16
                                }]}>
                                    {'12'}
                                </Text>
                                <Text style={[myStyle.textNormal, {
                                    color: Colors.grayColor, fontSize: 14
                                }]}>
                                    {'Wrong'}
                                </Text>
                            </View>

                            <View style={{ flex:1,height:95, borderWidth: 2, borderRadius: 20, paddingVertical: 8, paddingHorizontal: 12, borderColor: '#a77e39',marginHorizontal:7, justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={[myStyle.textBold, {
                                    color: Colors.textDarkColor, fontSize: 16
                                }]}>
                                    {'91%'}
                                </Text>
                                <Text style={[myStyle.textNormal, {
                                    color: Colors.grayColor, fontSize: 14
                                }]}>
                                    {'Percentage'}
                                </Text>
                            </View>
                        </View>




                    </View>

                    <View style={{
                        backgroundColor: Colors.blue,
                        paddingHorizontal: 20,
                        paddingVertical: 14,
                        borderBottomLeftRadius: 20,
                        borderBottomRightRadius: 20,
                        marginHorizontal: 15,
                        marginTop:-15,

                    }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',marginTop:15 }}>
                            <Text style={[myStyle.textNormal, {
                                color: Colors.grayColor, fontSize: 14
                            }]}>
                                {'Remark'}
                            </Text>

                            <Image
                                style={{ height: 27, width: 27, marginRight: 10 }}
                                source={require('../../assets/spark.png')}
                            />
                        </View>

                        <Text style={[myStyle.textNormal, {
                            color: Colors.whiteText, fontSize: 18
                        }]}>
                            {'Keep It Up!'}
                        </Text>
                    </View> */}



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
    // i
});

const mapStateToProps = (state) => {
    const common = state.indexReducer;
    const akshita = state.indexReducerAkshita;
    const jaswant = state.indexReducerJaswant;

    return {
        quizResultList: akshita.quizResultList,
        exam_info: jaswant.exam_info,



    }
}

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({

        setQuizResultList: (list) => setQuizResultList(list),

        // setIsLoadingReview: (list) => setIsLoadingReview(list),
        // setQuestionsList: (list) => setQuestionsList(list),
        // setAttemptQuiz: (attempt) => setAttemptQuiz(attempt),
        // setSkipedQuiz: (skiped) => setSkipedQuiz(skiped),
        // // by akshita
        // setIsSubmit: (details) => setIsSubmit(details),
    }, dispatch)
}

export default connect(mapStateToProps, mapDispatchToProps)(QuizResultScreen)
