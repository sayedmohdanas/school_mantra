import React, { Component } from "react";
import { FlatList, Image, PixelRatio, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../../common/Colors";
import { myStyle } from "../../common/myStyle";
import { CustomeButtton } from "../../components/CustomeButtton";
import Header from "../../components/Header";
import { setQuestionsList } from "../../redux_store/actions/indexActionsJaswant";
// import { setQuizList } from "../../redux_store/actions/in

import QuizSheet from "../component/QuizSheet";
import QuizSuggetionColor from "../component/QuizSuggetionColor";

class QuizSolutionListScreen extends Component {
    constructor(props) {
        super(props);
        this.state = {
        }
    }
    componentDidMount = () => {
        // this.props.setQuizList()
    }
    onPressBack = () => {
        this.props.navigation.goBack()
    }

    onPressQuizNo = () => {
        this.props.navigation.navigate('QuizSolutionDescription')
    }

    onGetSolution = () => {
        this.props.navigation.navigate('QuizSolutionDescription')
    }

    _renderItem = (dataItem) => {
        return (
            <TouchableOpacity
                onPress={() => this.onPressQuizNo()}
                style={{ backgroundColor: "#E9EDF8", flex: 1, margin: 12, paddingVertical: 15, borderRadius: 11, alignItems: 'center' }}>
                <Text style={[myStyle.textBold, { fontSize: 14 }]}>
                    {dataItem.item.number}
                </Text>
            </TouchableOpacity>
        )
    }


    render() {
        return (
            <SafeAreaView style={myStyle.container}>
                <View style={[myStyle.container]}>

                    <View style={{
                        borderBottomRightRadius: 20,
                        borderBottomLeftRadius: 20,
                        backgroundColor: 'white',
                        elevation: 3,
                        paddingVertical: 12,
                        paddingBottom: 20
                    }}>
                        <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <TouchableOpacity
                                onPress={() => this.onPressBack()}
                                style={{ position: 'absolute', left: 0, padding: 15 }}
                            >
                                <Image
                                    source={require('../../../assets/back.png')}
                                    style={{ height: 17, width: 17, resizeMode: 'contain' }}
                                />
                            </TouchableOpacity>
                            <Text style={[myStyle.textBold, { fontSize: 14 }]}>{' Quiz'} </Text>
                        </View>
                        <View style={{ flexDirection: 'row', marginTop: 42, justifyContent: 'space-around' }}>
                            <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'Attempt : 18:20'} </Text>
                            <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'Skip : 2'} </Text>
                        </View>
                    </View>

                    <View style={{ flex: 1, marginHorizontal: 15, paddingBottom: 15, marginTop: 10, }}>

                        <FlatList
                            contentContainerStyle={{ marginTop: 25 }}
                            data={this.props.quizNumberList}
                            renderItem={this._renderItem}
                            // ListHeaderComponent={this.renderHeaderItem}
                            keyExtractor={(item, index) => "key" + index}
                            numColumns={5}
                            showsVerticalScrollIndicator={false}
                        />

                        <QuizSuggetionColor
                            style={{ marginHorizontal: 12 }}
                        />

                        <CustomeButtton
                            onPress={() => { this.onGetSolution() }}
                            title='Get Solutions'
                            style={{ marginBottom: 20, marginTop: 30, marginHorizontal: 20 }}
                            titleStyle={[myStyle.textBold, { color: 'white', fontSize: 14 }]}
                        />
                    </View>

                </View >
            </SafeAreaView >

        )
    }
}


const styles = StyleSheet.create({



});


const mapStateToProps = (state) => {
    const common = state.indexReducer;
    const akshita = state.indexReducerAkshita;


    return {
        quizComplexity: akshita.quizComplexity,
        eLearningSyllabusList: akshita.eLearningSyllabusList,
        quizNumberList: akshita.quizNumberList,
        subjectName: akshita.subjectName


    };
};

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators(
        {
            setQuizComplexity: (list) => setQuizComplexity(list),
            setQuestionsList: (list) => setQuestionsList(list)
        }, dispatch);
};
export default connect(mapStateToProps, mapDispatchToProps)(QuizSolutionListScreen);