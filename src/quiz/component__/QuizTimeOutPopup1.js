import React, { Component } from 'react'
import { ActivityIndicator, Dimensions, Image, SafeAreaView, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import Colors from '../common/Colors';
import { debugLog } from '../common/Constants';
import { myStyle } from '../common/myStyle';
import { hitSaveAnswerApi } from '../redux_store/actions/indexActionApi';
import { setIsClickedOption, setIsLoadingSaveAndSubmit, setIsSaveAndNext, setIsSubmit, setUpdateQuizList } from '../redux_store/actions/indexActionsJaswant';
import { CustomeButtton } from './CustomeButton';


class QuizTimeOutPopup1 extends Component {




    render() {
        return (
            // <SafeAreaView style={myStyle.container} >

            <View
                // onPress={props.onPress}
                style={{
                    height,
                    width,
                    position: 'absolute',
                    justifyContent: 'center',
                    backgroundColor: '#0003',
                }}>
                <StatusBar hidden />
                <View style={{
                    backgroundColor: 'white',
                    borderRadius: 20,
                    marginHorizontal: 20,
                    height: 200,
                    paddingVertical: 20,
                    justifyContent: 'center',
                    elevation: 1
                }}>

                    <Text style={[myStyle.textBold, { color: Colors.textColor, textAlign: 'center', fontSize: 20 }]}>
                        {`Time's up!`}
                    </Text>

                    <TouchableOpacity
                        style={{ padding: 8, borderRadius: 5, position: 'absolute', bottom: 20, right: 20, backgroundColor: Colors.blue }}
                        onPress={this.props.onOk}
                    >
                        <Text style={[myStyle.textNormal, { color: Colors.whiteText, textAlign: 'center', fontSize: 16 }]}>
                            {'OK'}
                        </Text>
                    </TouchableOpacity>

                </View>

            </View >
            // </SafeAreaView>
        )
    }
}


const { width, height } = Dimensions.get('window')

const mapStateToProps = (state) => {
    const common = state.indexReducer;
    const akshita = state.indexReducerAkshita;
    const quiz = state.indexReducerQuiz;
    const jaswant = state.indexReducerJaswant;

    return {

        quiz_attempt_index: jaswant.quiz_attempt_index,
        get_question: jaswant.get_question,
        save_a_id: jaswant.save_a_id,
        isClickedOption: jaswant.isClickedOption,
    };
};

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators(
        {
            setIsClickedOption: (isTrue) => setIsClickedOption(isTrue),
            setIsSubmit: (details) => setIsSubmit(details),
            setIsLoadingSaveAndSubmit: (skiped) => setIsLoadingSaveAndSubmit(skiped),
            setIsSaveAndNext: (isTrue) => setIsSaveAndNext(isTrue),
            setUpdateQuizList: (index, skip_attempt) => setUpdateQuizList(index, skip_attempt),
            hitSaveAnswerApi: (param) => hitSaveAnswerApi(param),

        }, dispatch);
};
export default connect(mapStateToProps, mapDispatchToProps)(QuizTimeOutPopup1);
