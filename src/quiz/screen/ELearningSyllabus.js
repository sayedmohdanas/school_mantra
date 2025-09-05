import React, {Component} from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  FlatList,
} from 'react-native';
import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import Colors from '../../common/Colors';
import {debugLog} from '../../common/Constants';
import {myStyle} from '../../common/myStyle';
import Header from '../../components/Header';
// import { setELearningQuizDesc } from "../../redux_store/actions/indexActionsAkshita";
import ExpertPopUp from '../component/ExpertPopUp';
import SyllabusPopup from '../component/SyllabusPopup';
import ELearningSyllabusList_Row from '../row/ELearningSyllabusList_Row';
import { UpperCase } from '../../common/CommonFunction';

class ELearningSyllabus extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isPopUp: false,
      isComingSoon: false,
      chapter_id: 0,
      chapter_name:""
    };
  }

  setIsPopUp = () => {
    this.setState({isPopUp: !this.state.isPopUp});
  };

  setIsComingSoon = () => {
    this.setState({
      isComingSoon: !this.state.isComingSoon,
      isPopUp: !this.state.isPopUp,
    });
  };

  onPressBack = () => {
    this.props.navigation.goBack();
  };
  _renderItem = dataItem => {
    
    return (
      <>
       <ELearningSyllabusList_Row
        dataRow={dataItem.item}
        onPress={() => {
          // debugLog()
          this.setState({chapter_name:dataItem.item[1].chapter_name})
          this.setState({chapter_id: dataItem.item[1].chapter_id});
          this.setIsPopUp();
        }}
      />
      </>
    );
  };

  onPressQuiz = dataRow => {
    // this.props.setELearningQuizDesc(dataRow)
    // debugLog(dataRow)
    this.props.navigation.navigate('AboutQuizScreen', {
      subject_id: this.props.eLearningSyllabusList.subject_id,
      chapter_id: this.state.chapter_id,
      chapter_name:this.state.chapter_name
    });
  };

  onPressWatchVideo = () => {
    // this.props.setELearningQuizDesc(dataRow)
    this.props.navigation.navigate('VideoListScreen');
  };

  render() {
    try {
      return (
        <SafeAreaView style={myStyle.container}>
          <View style={myStyle.container}>
            <Header
            onPressFilter={()=>{
              this.props.navigation.navigate('AboutQuizScreen', {
                subject_id: this.props.eLearningSyllabusList.subject_id,
                chapter_id: this.state.chapter_id,
                chapter_name:this.props.eLearningSyllabusList.subject_name
              });
            }}
              onPressBack={this.onPressBack}
              title={
               UpperCase(this.props.eLearningSyllabusList.subject_name + '-Syllabus')
              }
              style={{
                height: 70,
                backgroundColor: Colors.whiteText,
                borderBottomRightRadius: 20,
                borderBottomLeftRadius: 20,
              }}
              filter={require("../../../assets/quiz.png")}
            />

            <View style={{flex: 1, marginTop: 8}}>
              <FlatList
                contentContainerStyle={{paddingBottom: 50}}
                data={Object.entries(this.props.eLearningSyllabusList).splice(
                  0,
                  Object.entries(this.props.eLearningSyllabusList).length - 2,
                )}
                renderItem={this._renderItem}
                keyExtractor={(item, index) => 'key' + index}
              />
            </View>

            {this.state.isPopUp ? (
              <SyllabusPopup
                onPressCancel={() => this.setIsPopUp(this.state.isPopUp)}
                onPressWatchvideo={this.onPressWatchVideo}
                onPressQuiz={this.onPressQuiz}
                onPressHelp={() => this.setIsComingSoon()}
              />
            ) : null}

            {this.state.isComingSoon ? (
              <ExpertPopUp
                onPress={() => this.setIsComingSoon(this.state.isComingSoon)}
              />
            ) : null}
          </View>
        </SafeAreaView>
      );
    } catch (error) {
      debugLog(error);
    }
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColor,
  },
  // i
});

const mapStateToProps = state => {
  const common = state.indexReducer;
  const akshita = state.indexReducerAkshita;
  const jaswant = state.indexReducerJaswant;

  return {
    eLearningSyllabusList: akshita.eLearningSyllabusList,
  };
};

const mapDispatchToProps = dispatch => {
  return bindActionCreators(
    {
      // setELearningQuizDesc: (list) => setELearningQuizDesc(list)
    },
    dispatch,
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(ELearningSyllabus);
