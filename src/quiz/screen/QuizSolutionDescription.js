import React, { Component } from "react";
import { Dimensions, FlatList, Image, ImageBackground, PixelRatio, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../../common/Colors";
import { debugLog } from "../../common/Constants";
import { myStyle } from "../../common/myStyle";
import { CustomeButtton } from "../../components/CustomeButtton";
import { setQuizOptionList } from "../../redux_store/actions/indexActionsJaswant";

class QuizSolutionDescription extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isClicked: false,
            quistionNumber: 0,
            numColumns: 2
        }
    }

    onSelect = () => {
        this.setState({ isClicked: true })
    }
    onPressBack = () => {
        this.props.navigation.goBack()
    }

    onSkip = () => {
        // this.props.navigation.goBack()
        alert('Coming soon...')
    }

    // onNext = () => {
    //     // this.props.navigation.goBack()
    //     this.setState({ isClicked: false })
    //     alert('Coming soon...')
    // }

    onUpdateOption = (index) => {
        this.onSelect()
        this.props.setQuizOptionList(index)
    }

    onNext = () => {
        // this.props.navigation.navigate('QuizResultScreen')
        alert("coming soon...")
    }


    _renderItem = (dataItem) => {
        debugLog(dataItem.item)
        return (
            <View>
                <TouchableOpacity
                    onPress={() => { this.onUpdateOption(dataItem.index) }}
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        paddingHorizontal: 20,
                        paddingVertical: 10,
                        marginTop: 10,
                        borderRadius: 10,
                        backgroundColor: dataItem.item.selected_option ? '#E1F0E9' : Colors.backgroundColor,
                        borderWidth: 1,
                        borderColor: dataItem.item.selected_option ? Colors.greenColor : Colors.backgroundColor
                    }} >
                    <Text style={[myStyle.textNormal, { fontSize: 14, color: dataItem.item.selected_option ? Colors.greenColor : Colors.grayColor }]} >
                        <Text style={[myStyle.textBold, { fontSize: 14, color: dataItem.item.selected_option ? Colors.greenColor : Colors.grayColor }]} >
                            {String.fromCharCode(65 + dataItem.index)}{' :  '}
                        </Text>
                        {dataItem.item.textOption} </Text>
                    {dataItem.item.selected_option ? < Image
                        style={{ height: 24, width: 24, }}
                        source={require('../../../assets/currect.png')}
                    /> : null}
                </TouchableOpacity>
            </View>
        )
    }

    questionNumber = (quistion) => {
        return (
            <View>
                <Text style={[myStyle.textNormal, { fontSize: 16, paddingVertical: 5, textAlign: 'center' }]}>
                    {'Question : '}{quistion}
                </Text>

                <Text style={[myStyle.textNormal, { fontSize: 14, marginTop: 7, marginBottom: 5 }]}>
                    {'Q : Which of the following begins with these words? ' +
                        '“Good morning to the day; and next, my gold! ' +
                        'Open the shrine that I may see my saint'}
                </Text>

            </View>
        )
    }

    render() {

        return (
            <SafeAreaView style={myStyle.container}>
                <View style={[myStyle.container]}>

                    {/* ***********************************header************************************* */}
                    <View style={{
                        borderBottomRightRadius: 20,
                        borderBottomLeftRadius: 20,
                        backgroundColor: 'white',
                        elevation: 3,
                        paddingVertical: 12,
                        paddingBottom: 20,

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
                            <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'English Quiz Solutions'} </Text>
                        </View>
                        <View style={{ flexDirection: 'row', marginHorizontal: 20, marginTop: 42, justifyContent: 'space-between' }}>
                            <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'Question : 7:20'} </Text>
                            <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'Skip : 0'} </Text>
                        </View>
                    </View>
                    <View style={{ flex: 1, marginHorizontal: 15, marginVertical: 10 }} >

                        {this.questionNumber(1)}
                        <FlatList
                            contentContainerStyle={{ paddingBottom: 5 }}
                            data={this.props.quizOptionList}
                            renderItem={this._renderItem}
                            keyExtractor={(item, index) => 'key' + index}
                        />
                        <View style={{ marginBottom: 70 }}>
                            <Text style={[myStyle.textBold, { fontSize: 14 }]}>
                                {"Answer : "}
                                <Text style={[myStyle.textNormal, { fontSize: 14, color: Colors.greenColor }]}>
                                    {'Correct'}
                                </Text>
                            </Text>

                            <Text style={[myStyle.textBold, { fontSize: 14, color: Colors.dark, marginTop: 20 }]}>{"Solution:"} </Text>
                            <Text style={[myStyle.textNormal, { fontSize: 14, color: Colors.grayColor, marginTop: 5 }]}>
                                {'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce laoreet lacinia enim, a maximus nisi vestibulum ut. Aliquam ultricies purus vitae dignissim tristique. '}
                            </Text>
                        </View>


                        <CustomeButtton
                            onPress={() => { this.onNext() }}
                            title='Next'
                            style={{
                                // backgroundColor: this.state.isClicked ? Colors.blue : '#E9E9E9',
                                backgroundColor: Colors.blue,
                                elevation: 0,
                                marginVertical: 20, width: '85%', alignSelf: 'center'
                            }}
                            titleStyle={[myStyle.textBold, { color: 'white', fontSize: 14 }]}
                        />

                    </View>

                </View >
            </SafeAreaView >

        )
    }
}

const { width, height } = Dimensions.get('window')
const styles = StyleSheet.create({



});


const mapStateToProps = (state) => {
    const common = state.indexReducer;
    const akshita = state.indexReducerAkshita;
    const jaswant = state.indexReducerJaswant;


    return {
        quizComplexity: akshita.quizComplexity,
        eLearningSyllabusList: akshita.eLearningSyllabusList,
        quizOptionList: jaswant.quizOptionList,
    };
};

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators(
        {
            setQuizComplexity: (list) => setQuizComplexity(list),
            setQuizOptionList: (option) => setQuizOptionList(option),
        }, dispatch);
};
export default connect(mapStateToProps, mapDispatchToProps)(QuizSolutionDescription);