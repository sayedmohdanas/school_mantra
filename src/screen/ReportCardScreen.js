import React, { Component, createRef } from "react";
import {
  Image,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Pressable,
  Share,
} from "react-native";
import Colors from "../common/Colors";
import { ReportRow } from "../components/ReportRow";
import { myStyle } from "../common/myStyle";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { ReportCardHeader } from "../components/ReportCardHeader";
import { debugLog } from "../common/Constants";
import { convert_date } from "../common/CommonFunction";
import ViewShot, { captureRef } from "react-native-view-shot";
class ReportCardScreen extends Component {
  constructor(props) {
    super(props);
    this.myInputRef = createRef();
    this.state = {
      isPopUpMenu: false,
      x: 0,
      y: 0,
      quartterlyExamList: this.props.reportCardMarksList.map((e) => {
        return { exam: e.m_subject_table.subject };
      }),
      filter_value: "All",
      totalObtainedMarks: 0,
      totalMaxMarks: 0,
    };
  }
  // go back navigation
  onPressBack = () => {
    this.props.navigation.goBack();
  };
  // to get the report card details (date, subject, total , grade)
  _renderItem = (dataItem) => {
    return (
      <TouchableOpacity
        style={[
          myStyle.myshadow2,
          {
            flexDirection: "row",
            justifyContent: "space-around",
            // alignItems: 'center',
            backgroundColor:
              dataItem?.item?.min_marks >
              dataItem?.item?.student_marks[0]?.obtained_marks
                ? "#FCE7E3"
                : Colors.whiteText,
            marginHorizontal: 16,
            paddingLeft: 15,
            borderTopWidth: 1,
            borderTopColor: Colors.lightGray,
            // borderBottomRightRadius:
            //   dataItem.index == this.props.reportCardMarksList.marks.length - 1
            //     ? 20
            //     : 0,
            // borderBottomLeftRadius:
            //   dataItem.index == this.props.reportCardMarksList.marks.length - 1
            //     ? 20
            //     : 0,
          },
        ]}
      >
        <View
          style={{
            flex: 1.2,
            // borderBottomLeftRadius:
            //   dataItem.index == this.props.reportCardMarksList.marks.length - 1
            // ? 20
            // : 0,
            justifyContent: "center",
            paddingVertical: 10,
          }}
        >
          <Text
            style={[
              myStyle.textNormal,
              { fontSize: 12, color: Colors.textColor, fontWeight: "700" },
            ]}
          >
            {/* {dataItem[0].date_of_exam} */}
            {convert_date(dataItem.item.date_of_exam)}
          </Text>
        </View>

        <View
          style={{ flex: 1.5, justifyContent: "center", paddingVertical: 10.5 }}
        >
          <Text
            style={[
              myStyle.textNormal,
              { fontSize: 13, color: Colors.blue, fontWeight: "700" },
            ]}
          >
            {dataItem.item.m_subject_table.subject}
          </Text>
        </View>

        <View
          style={{ flex: 0.8, justifyContent: "center", paddingVertical: 10.5 }}
        >
          <Text
            style={[
              myStyle.textNormal,
              { fontSize: 13, color: Colors.textColor, fontWeight: "700" },
            ]}
          >
            {dataItem.item.max_marks}
          </Text>
        </View>

        <View
          style={{
            flex: 0.8,
            // borderBottomRightRadius:
            //   dataItem.index == this.props.reportCardMarksList.marks.length - 1
            //     ? 20
            //     : 0,
            justifyContent: "center",
            backgroundColor:
              dataItem.item.min_marks >
              dataItem?.item?.student_marks[0]?.obtained_marks
                ? "#FCE7E3"
                : "#F0F9EE",
            alignItems: "center",
            paddingHorizontal: 10,
          }}
        >
          <Text
            style={[
              myStyle.textNormal,
              {
                fontSize: 13,
                textAlign: "center",
                color: Colors.textColor,
                fontWeight: "700",
              },
            ]}
          >
            {dataItem?.item?.student_marks[0]?.absent
              ? "A"
              : dataItem?.item?.student_marks[0]?.obtained_marks || "-"}
            {/* {dataItem?.item?.student_marks[0]?.obtained_marks || '-'} */}
            {/* {dataItem.index == this.props.reportCardMarksList.length - 1 ? 20 : 0} */}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };
  // for the heading
  _renderHeader = () => {
    let totalObtainedMarks = 0;
    let totalMaxMarks = 0;
    let totalPassingMarks = 0;
    for (const item of this.props.reportCardMarksList) {
      if (item.student_marks && item?.student_marks.length > 0) {
        totalObtainedMarks += item?.student_marks[0]?.obtained_marks;
        totalMaxMarks += item?.max_marks;
        totalPassingMarks += item?.min_marks;
      }
    }
    const totalPercentage = (totalObtainedMarks / totalMaxMarks) * 100;
    return (
      <View>
        <ReportRow
          containerStyle={{ marginBottom: 5 }}
          grade={this.props.route.params.result.grade}
          percentage={totalPercentage.toFixed(2) + "%"}
          rank={this.props.route.params.result.rank}
        />

        {/*Circle Progress */}
        {this.props.route.params.exam_id == 1 ? (
          <View style={{ marginBottom: 16 }} />
        ) : (
          <View
            style={[
              myStyle.myshadow2,
              {
                flexDirection: "row",
                borderBottomRightRadius: 20,
                borderBottomLeftRadius: 20,
                justifyContent: "space-around",
                alignItems: "center",
                backgroundColor: Colors.whiteText,
                borderRadius: 15,
                marginHorizontal: 16,
                paddingVertical: 15,
                marginTop: 10,
                marginBottom: 15,
              },
            ]}
          >
            <View style={{ justifyContent: "center", alignItems: "center" }}>
              <Text
                style={[
                  myStyle.textNormal,
                  { fontSize: 13, fontWeight: "700", color: Colors.grayColor },
                ]}
              >
                {"Status"}
              </Text>
              <Text
                style={[
                  myStyle.textBold,
                  { fontSize: 15, textAlign: "center" },
                ]}
              >
                {" "}
                {totalObtainedMarks > totalPassingMarks ? "PASS" : "FAIL"}
              </Text>
            </View>

            <View
              style={{ width: 1, height: 50, backgroundColor: "lightgray" }}
            />

            <View style={{ justifyContent: "center", alignItems: "center" }}>
              <Text
                style={[
                  myStyle.textNormal,
                  { fontSize: 13, color: Colors.grayColor, fontWeight: "700" },
                ]}
              >
                {"Mark Obtain"}{" "}
              </Text>
              <Text style={[myStyle.textBold, { fontSize: 15 }]}>
                {" "}
                {totalObtainedMarks}{"/"}{totalMaxMarks}
              </Text>
            </View>
          </View>
        )}

        <View
          style={[
            myStyle.myshadow2,
            {
              flexDirection: "row",
              justifyContent: "space-around",
              // alignItems: 'center',
              backgroundColor: Colors.whiteText,
              paddingLeft: 15,
              borderTopLeftRadius: 20,
              marginHorizontal: 16,

              borderTopRightRadius: 20,
            },
          ]}
        >
          <View
            style={{
              flex: 1.2,
              justifyContent: "center",
              borderTopLeftRadius: 20,
              paddingVertical: 12,
            }}
          >
            <Text style={[myStyle.textBold, { fontSize: 15 }]}>{"Date"}</Text>
          </View>

          <View
            style={{ flex: 1.5, justifyContent: "center", paddingVertical: 12 }}
          >
            <Text style={[myStyle.textBold, { fontSize: 15 }]}>
              {"Subject"}
            </Text>
          </View>

          <View
            style={{ flex: 0.8, justifyContent: "center", paddingVertical: 12 }}
          >
            <Text style={[myStyle.textBold, { fontSize: 15 }]}>{"Max"}</Text>
          </View>

          <View
            style={{
              flex: 0.8,
              justifyContent: "center",
              backgroundColor: "#F0F9EE",
              alignItems: "center",
              borderTopRightRadius: 20,
              paddingHorizontal: 10,
            }}
          >
            <Text style={[myStyle.textBold, { fontSize: 14 }]}>{"Obtain"}</Text>
          </View>
        </View>
      </View>
    );
  };
  onPressMenu = (event) => {
    this.setState({
      isPopUpMenu: !this.state.isPopUpMenu,
      x: event.layout.x,
      y: event.layout.y,
    });
  };
  onPressClassTest = (event) => {
    this.setState({ isPopUpMenu: !this.state.isPopUpMenu });
    // this.props.navigation.navigate('FeeScreenMemo')
  };
  onPressQuarterly = (event) => {
    this.setState({ isPopUpMenu: !this.state.isPopUpMenu });
    // this.props.navigation.navigate('FeeScreenMemo')
  };
  onPressHalfYearly = (event) => {
    this.setState({ isPopUpMenu: !this.state.isPopUpMenu });
    // this.props.navigation.navigate('FeeScreenMemo')
  };
  onPressAnnually = (event) => {
    this.setState({ isPopUpMenu: !this.state.isPopUpMenu });
    // this.props.navigation.navigate('FeeScreenMemo')
  };
  filter_subject(arr, type) {
    if (type == "All") {
      return arr;
    } else {
      return arr.filter((e) => {
        return e.subject == type;
      });
    }
  }
  removeDuplicates(arr) {
    const seen = new Set();
    return arr.filter((item) => {
      const isDuplicate = seen.has(item.exam);
      seen.add(item.exam);
      return !isDuplicate;
    });
  }
  filterBySubject(exams, subjectName) {
    if (subjectName != "All") {
      return exams.filter(
        (exam) => exam.m_subject_table.subject === subjectName
      );
    } else {
      return exams;
    }
  }
  shareImage = async (imageUrl) => {
    try {
      const uri = await captureRef(this.myInputRef, {
        format: "png",
        quality: 0.7,
      });
      await Share.share({ url: uri });
    } catch (e) {
      console.log(e);
    }
  };
  render() {
    const { filter_value } = this.state;

    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          <ReportCardHeader
            onPressBack={this.onPressBack}
            icon1={require("../../assets/profile.png")}
            txt="Report Card"
            icon2={require("../../assets/pdf.png")}
            isMenu={true}
            onPressMenu={this.onPressMenu}
            year={"21-22"}
            onSubject={(e) => {
              this.setState({ filter_value: e });
            }}
            onDownload={() => {
              this.shareImage();
            }}
            onAll={(e) => {
              this.setState({ filter_value: e });
            }}
            // year={this.props.sessionYear}
            exam_name={this.props.route.params.exam_name}
            data={this.removeDuplicates(this.state.quartterlyExamList)}
          />

          {/* Report Card */}

          {/* <View style={[myStyle.myshadow2, { borderRadius: 20, marginHorizontal: 25, marginBottom: 100, backgroundColor: 'white' }]}> */}
          <ViewShot ref={this.myInputRef}>
            <FlatList
              contentContainerStyle={{ paddingBottom: 150 }}
              data={this.filterBySubject(
                this.props.reportCardMarksList,
                filter_value
              )}
              renderItem={this._renderItem}
              ListHeaderComponent={this._renderHeader}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item, index) => "key" + index}
            />
          </ViewShot>
          {/* </View> */}

          {/* <TouchableOpacity style={{
                        backgroundColor: Colors.blue,
                        alignSelf: 'center',
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '80%',
                        position: 'absolute',
                        elevation: 3,
                        bottom: 20,
                        paddingVertical: 15,
                        borderRadius: 18
                    }} >
                        <Text style={[myStyle.textNormal, { fontSize: 14, color: 'white' }]} >
                            {'Download PDF'} </Text>

                        <Image
                            source={require('../../assets/pdf.png')}
                            style={{ height: 18, width: 18, resizeMode: 'contain' }}
                        />
                    </TouchableOpacity> */}

          {this.state.isPopUpMenu ? (
            <View
              style={{
                position: "absolute",
                backgroundColor: Colors.whiteText,
                elevation: 20,
                left: this.state.x - 100,
                top: this.state.y + 50,
                borderRadius: 10,
              }}
            >
              <Pressable
                android_ripple={{ color: Colors.blue, borderless: false }}
                onPress={() => this.onPressClassTest()}
                style={{
                  paddingVertical: 12,
                  borderRadius: 10,
                  paddingHorizontal: 25,
                  backgroundColor: Colors.backgroundColor,
                }}
              >
                <Text
                  style={[
                    myStyle.textBold,
                    { color: Colors.grayColor, fontSize: 12 },
                  ]}
                >
                  {"Class Test"}
                </Text>
              </Pressable>

              <Pressable
                android_ripple={{ color: Colors.blue, borderless: false }}
                onPress={() => this.onPressQuarterly()}
                style={{ paddingVertical: 12, paddingHorizontal: 25 }}
              >
                <Text
                  style={[
                    myStyle.textBold,
                    { color: Colors.grayColor, fontSize: 12 },
                  ]}
                >
                  {"Quarterly"}
                </Text>
              </Pressable>

              <Pressable
                android_ripple={{ color: Colors.blue, borderless: false }}
                onPress={() => this.onPressHalfYearly()}
                style={{ paddingVertical: 12, paddingHorizontal: 25 }}
              >
                <Text
                  style={[
                    myStyle.textBold,
                    { color: Colors.grayColor, fontSize: 12 },
                  ]}
                >
                  {"HalfYearly"}
                </Text>
              </Pressable>

              <Pressable
                android_ripple={{ color: Colors.blue, borderless: false }}
                onPress={() => this.onPressAnnually()}
                style={{ paddingVertical: 12, paddingHorizontal: 25 }}
              >
                <Text
                  style={[
                    myStyle.textBold,
                    { color: Colors.grayColor, fontSize: 12 },
                  ]}
                >
                  {"Annually"}
                </Text>
              </Pressable>
            </View>
          ) : null}
        </View>

        {this.props.is_loading ? (
          <View
            style={{
              width: "100%",
              height: "100%",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#0008",
              elevation: 10,
              position: "absolute",
            }}
          >
            <View
              style={{
                borderRadius: 10,
                backgroundColor: "white",
                height: 200,
                width: 300,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <ActivityIndicator size={"large"} color={Colors.blue} />
              <Text style={{ fontSize: 14 }}>
                {"Please wait for a while..."}{" "}
              </Text>
            </View>
          </View>
        ) : null}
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
  const jas = state.indexReducerJaswant;

  return {
    reportCardMarksList: jas.reportCardMarksList,
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      // setEmptyWeek: () => setEmptyWeek(),
    },
    dispatch
  );
};
export default connect(mapStateToProps, mapDispatchToProps)(ReportCardScreen);
