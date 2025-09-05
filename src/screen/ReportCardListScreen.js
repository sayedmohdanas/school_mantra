import React, { Component } from "react";
import {
  Image,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Alert,
} from "react-native";
import Colors from "../common/Colors";
import { ReportHeader } from "../components/ReportHeader";
import { myStyle } from "../common/myStyle";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import {
  hitReportCardListApi,
  hitReportCardMarksApi,
} from "../redux_store/actions/indexActionApi";
import {
  setClassTestData,
  setClassTestSubjects,
  setReportCardList,
  setReportCardMarksList,
} from "../redux_store/actions/indexActionsJaswant";
import Constants, { debugLog } from "../common/Constants";
import { Loader } from "../components/Loader";
import { UpperCase } from "../common/CommonFunction";
import NoDataComponent from "../components/NoDataComponent";

class ReportCardListScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      reportCardList: [],
      loader: false,
    };
  }

  onPressBack = () => {
    this.props.navigation.goBack();
  };
  async get_exam_list() {
    let headersList = {
      "Content-Type": "application/json",
    };
    this.setState({ loader: true });
    let bodyContent = JSON.stringify({
      pt_id: this.props.students_details.student_details[0].promotion_table?.id,
      session_data: {
        db_name: this.props.students_details.db_name.split(".")[0],
        session_year: this.props.students_details.session_resp[0]?.session_year,
      },
    });
    let response = await fetch(Constants.API_NODE_URL + "get-st-exams", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    }).finally(() => {
      this.setState({ loader: false });
    });
    let data = await response.json();
    this.setState({ reportCardList: data });
  }
  //api for report card Exam list
  componentDidMount() {
    this.get_exam_list();
  }

  onPress = async (item) => {
    let headersList = {
      "Content-Type": "application/json",
    };

    let bodyContent = JSON.stringify({
      exam_id: item.item.id,
      p_id: this.props.students_details.student_details[0].promotion_table?.id,
      session_data: {
        db_name: this.props.students_details.db_name.split(".")[0],
        session_year: this.props.students_details.session_resp[0]?.session_year,
      },
    });
    let response = await fetch(Constants.API_NODE_URL + "get-st-marks-app", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    });
    let data = await response.json();
    console.log("data", data);
    if (data) {
      this.props.setReportCardMarksList(data);
      this.props.navigation.navigate("ReportCardScreen", {
        exam_name: item.item.exam_name,
        result: this.state.reportCardList,
      });
    }
  };

  _renderItem = (dataItem) => {
    const totalPercentage =
      (dataItem.item.obtained_marks / dataItem.item.total_marks) * 100;
    return (
      <TouchableOpacity
        onPress={() => {
          this.onPress(dataItem);
        }}
        style={{
          flexDirection: "row",
          borderTopWidth: dataItem.index != 0 ? 1 : 0,
          paddingHorizontal: 10,
          borderTopColor: Colors.lightGray,
          paddingVertical: 20,
        }}
      >
        <Text
          style={[
            myStyle.textBold,
            { flex: 2, color: Colors.grayColor, fontSize: 14, marginLeft: 30 },
          ]}
        >
          {dataItem.item.exam_name}
        </Text>
      <Text style={[myStyle.textMedium, { fontSize: 16, flex: 0.8 }]}>
          {totalPercentage.toFixed(2) + "%"}
        </Text>
        <Image
          style={{ height: 20, width: 20, resizeMode: "contain" }}
          source={require("../../assets/next_button.png")}
        />
      </TouchableOpacity>
    );
  };

  render() {
    // console.warn(this.props.students_details.student_details[0].promotion_table?.m_class.id);
    console.log('log====anas===',this?.state?.reportCardList?.result);
    
    console.log('this.state.reportCardList.result', this.state.reportCardList.result);
    // console.warn(this.props.students_details.student_details[0].promotion_table?.class_sections_table?.id);
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          // translucent={true}
          backgroundColor={"white"}
          barStyle="dark-content"
        />
        <View style={styles.container}>
          <ReportHeader
            isMenu={false}
            onPressBack={this.onPressBack}
            // icon1={require("../../assets/profile.png")}≥
            year={this.props.students_details?.session_resp[0]?.session_year}
            txt={UpperCase("Report-Card")}
            icon2={require("../../assets/filter1.png")}
            style={{
              borderBottomRightRadius: 20,
              borderBottomLeftRadius: 20,
              paddingVertical: 2,
            }}
          />

          {this.state?.reportCardList?.result?.length > 0 ? (
            <View style={[myStyle.myshadow2, { borderRadius: 20, margin: 20, backgroundColor: "white" }]}>
              <FlatList
                data={this.state.reportCardList.result}
                renderItem={this._renderItem}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item, index) => "key" + index}
              />
            </View>
          ) : (

            <View style={{ flex: 1 }}>
              {!this.state.loader && (
                <NoDataComponent message="No Report Cards Found" />
              )}
            </View>

          )}



          {this.state.loader ? <Loader /> : null}
        </View>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'space-between',
    backgroundColor: Colors.backgroundColor,
  },
  txt: {
    fontSize: 34,
    fontWeight: "bold",
    paddingTop: 40,
    color: Colors.textColor,
  },
});

const mapStateToProps = (state) => {
  const common = state.indexReducer;
  const akshita = state.indexReducerAkshita;
  const jaswant = state.indexReducerJaswant;

  return {
    isLoading: common.isLoading,
    reportCardList: jaswant.reportCardList,
    reportCardMarksList: jaswant.reportCardMarksList,
    students_details: common.students_details,
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      // setEmptyWeek: () => setEmptyWeek(),
      hitReportCardListApi: (param) => hitReportCardListApi(param),
      setReportCardList: (list) => setReportCardList(list),
      hitReportCardMarksApi: (params) => hitReportCardMarksApi(params),
      setReportCardMarksList: (list) => setReportCardMarksList(list),
      setClassTestData: (list) => setClassTestData(list),
    },
    dispatch
  );
};
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ReportCardListScreen);
