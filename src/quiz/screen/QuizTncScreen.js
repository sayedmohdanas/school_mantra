import React, { Component } from "react";
import { ActivityIndicator, FlatList, Image, PixelRatio, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import WebView from "react-native-webview";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../../common/Colors";
import { myStyle } from "../../common/myStyle";
import Header from "../../components/Header";
import { setELearningList, setELearningSyllabusList } from "../../redux_store/actions/indexActionsAkshita";

class QuizTncScreen extends Component {
    constructor(props) {
        super(props);
        this.state = {

        }
    }




    onPressBack = () => {
        this.props.navigation.goBack()
    }

    renderLoadingView() {
        return (
            <View style={{
                borderRadius: 10,
                backgroundColor: "white",
                flex: 1,
            }}>
                <ActivityIndicator
                    size={"large"}
                    color={Colors.textColor}
                    hidesWhenStopped={true}
                />
            </View>
        );
    }


    render() {
        return (
            <SafeAreaView style={myStyle.container}>
                <View style={myStyle.container} >
                    <Header onPressBack={this.onPressBack}
                        title="E-Learning"
                        style={{ height: 70, backgroundColor: Colors.whiteText, borderBottomRightRadius: 20, borderBottomLeftRadius: 20 }}
                    />

                    <View style={{ flex: 1, marginTop: 8, paddingBottom: 15 }}>

                        <WebView
                            source={{ uri:this.props.route.params.tnc }}
                            javaScriptEnabled={true}
                            domStorageEnabled={true}
                            originWhitelist={['*']}
                            renderLoading={this.renderLoadingView}
                            startInLoadingState={true}
                        />
                    </View>
                </View>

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
        eLearningList: akshita.eLearningList,
    };
};

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators(
        {
            setELearningList: (list) => setELearningList(list),
            setELearningSyllabusList: (list) => setELearningSyllabusList(list)
        }, dispatch);
};
export default connect(mapStateToProps, mapDispatchToProps)(QuizTncScreen);