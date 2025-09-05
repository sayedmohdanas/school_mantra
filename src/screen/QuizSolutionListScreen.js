import React, { useEffect, useState } from "react";
import { ActivityIndicator, Dimensions, FlatList, SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../common/Colors";
import { debugLog } from "../common/Constants";
import { myStyle } from "../common/myStyle";
import { setPrefs } from "../common/Prefs";
import { CustomeButtton } from "../components/CustomeButton";
import HeaderComponent from "../components/HeaderComponent";
import QuizSheet from "../components/QuizSheet";
import {
    setAttemptQuiz,
    setQuestionsIndex, setQuestionsList, setQuizSession, setSkipedQuiz
} from "../redux_store/actions/indexActionsJaswant";

const QuizSolutionListScreen = (props) => {
    const [isLoading, setLoading] = useState(false)
    const [skiped, setSkiped] = useState(0)
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        return () => {
            props.setAttemptQuiz(0)
            props.setSkipedQuiz(0)
            props.setQuestionsIndex(0)
        }
    }, [])

    useEffect(() => {
        var myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        var raw = JSON.stringify({
            session_id: props.quiz_session
        });

        var requestOptions = {
            method: 'POST',
            headers: myHeaders,
            body: raw,
            redirect: 'follow'
        };

        setLoading(true)
        debugLog(raw)
        // return
        fetch("http://35.159.9.64:5512/api/get_question_list", requestOptions)
            .then(response => response.json())
            .then(result => {
                setLoading(false)
                props.setQuestionsList(result)
                setPrefs('quiz_list', JSON.stringify(result))
            })
            .catch(error => {
                setLoading(false)
                alert(error)
                console.log('error', error)
            });

    }, [])


    const onPressBack = () => {

        props.setQuestionsIndex(0)
        props.navigation.goBack()
    }


    const onStart = (index) => {
        props.setQuestionsIndex(index)
        props.navigation.navigate('QuizTestScreen')
    }

    const _renderItem = (dataItem) => {



        return (
            <TouchableOpacity
                onPress={() => onStart(dataItem.index)}
                style={{
                    backgroundColor: dataItem.item.status == 0 ? "#E9EDF8" : dataItem.item.status == -1 ? "red" : 'green',
                    width: Dimensions.get('window').width / 7.5,
                    height: Dimensions.get('window').width / 7.5,
                    margin: 10, paddingVertical: 15, borderRadius: 11, alignItems: 'center'
                }}>
                <Text style={[myStyle.textBold, { fontSize: 14 }]}>
                    {dataItem.index + 1}
                </Text>
            </TouchableOpacity>
        )
    }

    const renderHeaderItem = (data) => {

        let skip = 0
        let at = 0

        props.quiz_list.map((item, index) => {
            if (item.status == -1) {
                skip = skip + 1

            }

            if (item.status != -1 && item.status != 0) {
                at = at + 1

            }

            if (index == props.quiz_list.length - 1) {
                setSkiped(skip)
                setAttempt(at)
                props.setAttemptQuiz(at)
                props.setSkipedQuiz(skip)
            }

        })



        return (
            <View
                style={{ flexDirection: 'row', marginTop: 10, marginBottom: 20, marginHorizontal: 10, justifyContent: 'space-between' }}>
                <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'Attempt : ' + attempt + '/' + props.quiz_list.length} </Text>
                <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'Skip: ' + skiped} </Text>
                <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'Time:'} {props.exam_info.time_alloted} {'min'} </Text>
            </View>
        )
    }

    return (
        <SafeAreaView style={myStyle.container}>
            <View style={[myStyle.container]}>
                <HeaderComponent onPressBack={onPressBack}
                    // title={props.eLearningSyllabusList.subject_name + " Quiz"}
                    titleStyle={[myStyle.textBold, { fontSize: 14, color: 'black' }]}
                    style={{ height: 60, backgroundColor: Colors.whiteText, elevation: 2, borderBottomRightRadius: 20, borderBottomLeftRadius: 20 }}
                />

                <View style={{ flex: 1, marginHorizontal: 15, paddingBottom: 15, marginTop: 10, }}>

                    <FlatList
                        contentContainerStyle={{ marginTop: 25 }}
                        data={props.quiz_list}
                        renderItem={_renderItem}
                        ListHeaderComponent={renderHeaderItem}
                        keyExtractor={(item, index) => "key" + index}
                        numColumns={5}
                        showsVerticalScrollIndicator={false}
                    />

                    <QuizSheet
                        style={{ marginHorizontal: 10 }}
                    />

                    <CustomeButtton
                        // onPress={() => { isLoading ? null : onStart(props.quiz_attempt_index == 0 ? 0 : props.quiz_attempt_index) }}
                        title='Get Solutions'
                        style={{ marginBottom: 80, marginTop: 30, marginHorizontal: 20, width: '100%' }}
                        titleStyle={[myStyle.textBold, { color: 'white', fontSize: 14 }]}
                    >
                        {isLoading ? <ActivityIndicator style={{ marginLeft: 20 }} size="small" color="white" /> : null}
                    </CustomeButtton>
                </View>

            </View >
        </SafeAreaView >
    )
}



const mapStateToProps = (state) => {
    const common = state.indexReducer;
    const jazz = state.indexReducerJaswant;


    return {

        quiz_session: jazz.quiz_session,
        quiz_list: jazz.quiz_list,
        quiz_attempt_index: jazz.quiz_attempt_index,
        exam_info: jazz.exam_info,
    };
};

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators(
        {
            setQuizSession: (details) => setQuizSession(details),
            setQuestionsList: (list) => setQuestionsList(list),
            setQuestionsIndex: (index) => setQuestionsIndex(index),
            setAttemptQuiz: (attempt) => setAttemptQuiz(attempt),
            setSkipedQuiz: (skiped) => setSkipedQuiz(skiped),

        }, dispatch);
};
export default connect(mapStateToProps, mapDispatchToProps)(QuizSolutionListScreen);