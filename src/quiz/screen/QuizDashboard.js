import React, { Component } from "react";
import { View, Image, Text, ImageBackground, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity } from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../../common/Colors";
import { debugLog } from "../../common/Constants";
import Font from "../../common/Font";
import { myStyle } from "../../common/myStyle";
import { getPrefs, setPrefs } from "../../common/Prefs";
import { CustomeButtton } from "../../components/CustomeButtton";
import Header from "../../components/Header";
import { setQuizStudentName } from "../../redux_store/actions/indexActionsQuiz";

class QuizDashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      login_info: ''
    }
  }

  componentDidMount() {
  
    console.log('uuuuuuuuuuuuuuuuuuu');
    getPrefs('login_info').then((value) => {
      console.log('oooooooooooooo');
      if (value != undefined ) {
        console.log(value);
        this.setState({login_info:JSON.parse(value)})
        // this.props.setQuizStudentName(JSON.parse(value))
        return;
      }

    })
  }

  onPressBack = () => {
    this.props.navigation.goBack()
  }

  onLogout = () => {
    setPrefs('user_login', '')
    this.props.navigation.navigate('QuizLoginScreen')
  }

  // onClickAssistantSoftwareDeveloper=()=>{
  //   alert('hi')
  // }

  onStartTestNow = () => {
    this.props.navigation.navigate('AboutQuizScreen')
  }

  render() {
    return (
      <SafeAreaView style={myStyle.container}>
        <View style={myStyle.container} >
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
              justifyContent: 'space-between'
            }}>
              <TouchableOpacity
              // onPress={() => this.onPressBack()}
              >
                <Image
                  style={{ height: 17, width: 17, marginLeft: 20, tintColor: 'white', resizeMode: 'contain' }}
                  source={require('../../../assets/back.png')}
                />
              </TouchableOpacity>
              <Text style={[myStyle.textBold, { fontSize: 14, alignSelf: 'center' }]}>{'Dashboard'} </Text>
              <TouchableOpacity onPress={() => this.onLogout()}>
                <Image
                  style={{ height: 23, width: 23, marginRight: 10 }}
                  source={require('../../../assets/logout.png')}
                />
              </TouchableOpacity>
            </View>

          </View>

          <View style={{ flex: 1, marginTop: 15, paddingBottom: 15 }}>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 25 }}>
              <Text style={[myStyle.textBold, { fontSize: 22, textAlign: 'center', marginTop: 10 }]}>{"Welcome,"} </Text>
              <Text style={[myStyle.textBold, { fontSize: 22, textAlign: 'center', marginTop: 10 }]}>
                {/* {this.props.set_quiz_student_name}  */}
                {this.state.login_info.student_name}

                </Text>
            </View>

            <Text style={[myStyle.textBold, { fontSize: 18, marginTop: 20, fontFamily: Font.Montserrat, textAlign: 'center' }]}>
              {'Assistant Software Developer (Fresher)'}
            </Text>


            <CustomeButtton
              onPress={() => { this.onStartTestNow() }}
              title='Start Test Now'
              style={{ marginTop: 30, borderRadius: 10, paddingHorizontal: 10, alignSelf: 'center', marginRight: 20 }}
            />
          </View>
        </View>

      </SafeAreaView >

    )
  }
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center"
  },
  text: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "#000000a0"
  }
});


const mapStateToProps = (state) => {
  const common = state.indexReducer;
  const akshita = state.indexReducerAkshita;
  const jaswant = state.indexReducerJaswant;
  const quiz = state.indexReducerQuiz;

  return {
    set_quiz_student_name: quiz.set_quiz_student_name
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      // setQuizStudentName:(student_name)=>setQuizStudentName(student_name)

    }, dispatch);
};
export default connect(mapStateToProps, mapDispatchToProps)(QuizDashboard);