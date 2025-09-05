import React, { Component } from "react";
import {
  Image,
  PixelRatio,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../common/Colors";
import Constants, {
  Student_image,
  debugLog,
  getCurrentSession,
} from "../common/Constants";
import { myStyle } from "../common/myStyle";
import BottomNavigation from "../components/BottomNavigation";
import { Loader } from "../components/Loader";
import NotificationFeedScreen from "../components/NotificationFeedScreen";
import { StudentDetailsOptionMemo } from "../components/StudentDetailsOption";
import { hitGetAttendanceApi } from "../redux_store/actions/indexActionApi";
import {
  setAtendanceList,
  setEmptyWeek,
  setHolidayList,
} from "../redux_store/actions/indexActionsJaswant";
import { settotalpayamount } from "../redux_store/actions/indexActionAkshita";
import Orientation from "react-native-orientation-locker";
import Font from "../common/Font";
import { getInitials } from "../common/CommonFunction";
import { setyearlypercentage } from "../redux_store/actions/indexActions";
class StudentDetailsScreen extends Component {
  constructor(props) {
    super(props);
    // this.props.setEmptyWeek()
    this.state = {
      isCalendar: false,
      isLoading: false,
      yearly_present: [],
      total_days: "",
      total_holiday: [],
    };

    this.listView = null;
    this.listViewY = null;
    this.scrollInterval = null;
  }
  _onOrientationDidChange = (orientation) => {
    if (orientation == "LANDSCAPE-LEFT") {
      //do something with landscape left layout
    } else {
      //do something with portrait layout
    }
  };

  getDateCountExcludingWeekdays(startDate, endDate, excludedWeekdays) {
    // Create date objects for the start and end dates
    const currentDate = new Date(startDate);
    const targetDate = new Date();

    // Initialize a count variable to keep track of the valid dates
    let dateCount = 0;

    // Loop through the dates
    while (currentDate <= targetDate) {
      // Check if the current date is not a Sunday and not one of the excluded weekdays
      if (
        currentDate.getDay() !== 0 && // Sunday is 0
        !excludedWeekdays.includes(currentDate.getDay())
      ) {
        dateCount++;
      }

      // Move to the next day
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return dateCount;
  }

  _onOrientationDidChange = (orientation) => {
    if (orientation == "LANDSCAPE-LEFT") {
      //do something with landscape left layout
    } else {
      //do something with portrait layout
    }
  };
  onPressTeacher = () => {
    this.props.navigation.navigate("TeacherScreen");
    // alert('ccccccccccccc')
  };

  onPressBack = () => {
    this.props.navigation.goBack();
  };
  onPressNotification = () => {
    this.props.navigation.navigate("NotificationScreen");
  };

  onPressTimeTable = () => {
    this.props.navigation.navigate("LectureTimeTableScreen");
  };
  onPressFee = () => {
    this.props.settotalpayamount(0);
    this.props.navigation.navigate("FeeScreen1Memo");
  };
  onPressElearning = () => {
    this.props.navigation.navigate("ELearningScreen");
  };
  onPressReport = () => {
    this.props.navigation.navigate("ReportCardListScreen");
  };

  onPressCalandar = () => {
    this.props.navigation.navigate("MyCalanderMemo");
  };
  getMonthFromDate(dateString) {
    const date = new Date(dateString);
    return date.getMonth() + 1;
  }
  convert_data(data) {
    const result = {};
    const currentDate = new Date();
    const { firstDate, lastDate } = getFirstAndLastDateOfMonth(
      new Date().getFullYear(),
      new Date().getMonth() + 1
    );
    const startOfMonth = new Date(firstDate);
    for (
      let date = new Date(startOfMonth);
      date <= currentDate;
      date.setDate(date.getDate())
    ) {
      const dateString = date.toISOString().split("T")[0];
      const isSunday = date.getDay() === 0;
      result[dateString] = {
        selectedColor: isSunday ? "#6BB893" : "#FF0A0A",
        selected: true,
      };
      // Check if there's an entry for this date in the data and override the colors if necessary
      const dataEntry = data.find((item) => item.present_date === dateString);
      if (dataEntry) {
        result[dateString].selectedColor = Colors.blue; // You can customize the color here if there's data for that date.
      }
    }
    return result;
  }
  getFirstAndLastDateOfMonth(year, month) {
    const firstDate = new Date(year, month - 1, 1); // month is zero-based
    const lastDate = new Date(year, month, 0);

    const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    return {
      firstDate: formatDate(firstDate),
      lastDate: formatDate(lastDate),
    };
  }
  get_attendence = async (start_date, end_date) => {
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };

    let bodyContent = JSON.stringify({
      p_id: this.props.students_details.student_details[0].promotion_table.id,
      start_date: start_date,
      end_date: end_date,
      session_data: {
        db_name: this.props.students_details.db_name.split(".")[0],
        session_year:
          this.props.students_details?.session_resp[0]?.session_year,
      },
    });
    let response = await fetch(Constants.API_NODE_URL + "get-st-attendance", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    });

    let data = await response.json();
    return data;
  };
  isBetween(number, lowerBound, upperBound) {
    if (number == lowerBound) {
      return false;
    }
    if (number >= lowerBound && number <= upperBound) {
      return true;
    } else {
      return false;
    }
  }
  uniqueset = (data) => {
    const uniquePresentDates = new Set();

    // Filter the data array to keep only unique present dates
    const uniqueData = data.filter((item) => {
      if (!uniquePresentDates.has(item.present_date)) {
        uniquePresentDates.add(item.present_date);
        return true;
      }
      return false;
    });
    return uniqueData;
  };
  // get_data = async () => {
  //   let headersList = {
  //     Accept: "*/*",
  //     "User-Agent": "Thunder Client (https://www.thunderclient.com)",
  //     "Content-Type": "application/json",
  //   };

  //   let bodyContent = JSON.stringify({
  //     app: 1,
  //     session_data: {
  //       session_year: this.props.students_details?.student_details[0]?.profile_pic,
  //       db_name: this.props.students_details.db_name.split(".")[0],
  //     },
  //   });
  //   let response = await fetch(Constants.API_NODE_URL + "get-school-activity", {
  //     method: "POST",
  //     body: bodyContent,
  //     headers: headersList,
  //   });
  //   let data = await response.json();
  //   this.setState({ total_holiday: data.activity_resp });
  //   const start_date = new Date();
  //   start_date.setMonth(data?.school_schedule[0]?.session_from - 1);
  //   if (
  //     this.isBetween(
  //       data?.school_schedule[0]?.session_to,
  //       data?.school_schedule[0]?.session_from,
  //       12
  //     )
  //   ) {
  //     const end_session = new Date(); // Get the current date
  //     end_session.setMonth(data?.school_schedule[0]?.session_to - 1);
  //     this.setState({
  //       total_days: this.getDateCountExcludingWeekdays(
  //         start_date,
  //         end_session,
  //         [
  //           data?.school_schedule[0]?.week_off_to,
  //           data?.school_schedule[0]?.week_off_from,
  //         ]
  //       ),
  //     });
  //     this.get_attendence(start_date, end_session)
  //       .then((res) => {
  //         const total = this.uniqueset(res);
  //         if (total) {
  //           this.setState({ yearly_present: total.length });
  //         }
  //       })
  //       .catch((err) => {
  //         console.warn(err);
  //       });
  //   } else {
  //     const end_session = new Date(); // Get the current date
  //     end_session.setFullYear(end_session.getFullYear() + 1); // Add one year
  //     end_session.setMonth(data?.school_schedule[0]?.session_to - 1);
  //     this.setState({
  //       total_days: this.getDateCountExcludingWeekdays(
  //         start_date,
  //         end_session,
  //         [
  //           data?.school_schedule[0]?.week_off_to,
  //           data?.school_schedule[0]?.week_off_from,
  //         ]
  //       ),
  //     });
  //     this.get_attendence(start_date, end_session)
  //       .then((res) => {
  //         const total = this.uniqueset(res);
  //         if (total) {
  //           this.setState({ yearly_present: total.length });
  //           this.props.setyearlypercentage(10);

  //         }
  //       })
  //       .catch((err) => {
  //         console.warn(err);
  //       });
  //   }
  // };
  get_data = async () => {
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };

    let bodyContent = JSON.stringify({
      app: 1,
      session_data: {
        session_year: this.props.students_details?.student_details[0]?.profile_pic,
        db_name: this.props.students_details.db_name.split(".")[0],
      },
    });

    let response = await fetch(Constants.API_NODE_URL + "get-school-activity", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    });

    let data = await response.json();
    this.setState({ total_holiday: data.activity_resp });

    const start_date = new Date();
    start_date.setMonth(data?.school_schedule[0]?.session_from - 1);

    let end_session = new Date();
    if (this.isBetween(data?.school_schedule[0]?.session_to, data?.school_schedule[0]?.session_from, 12)) {
      end_session.setMonth(data?.school_schedule[0]?.session_to - 1);
    } else {
      end_session.setFullYear(end_session.getFullYear() + 1);
      end_session.setMonth(data?.school_schedule[0]?.session_to - 1);
    }

    // calculate total_days
    const total_days = this.getDateCountExcludingWeekdays(
      start_date,
      end_session,
      [
        data?.school_schedule[0]?.week_off_to,
        data?.school_schedule[0]?.week_off_from,
      ]
    );

    this.setState({ total_days });

    try {
      const res = await this.get_attendence(start_date, end_session);
      const total = this.uniqueset(res);

      if (total) {
        const yearly_present = total.length || 0;
        this.setState({ yearly_present });

        // ✅ Calculate percentage once
        const yearly_percentage =
          (yearly_present / (total_days - this.state?.total_holiday?.length)) * 100;

        // ✅ Store percentage in parent / redux only once
        this.props.setyearlypercentage(Math.round(yearly_percentage));
      }
    } catch (err) {
      console.warn(err);
    }
  };

  async componentDidMount() {
    // Check only for null or undefined
    if (this.props.yearly_percentage == null || this.props.yearly_percentage == undefined) {
      console.log("Fetching yearly percentage...");
      await this.get_data();
    } else {
      console.log("Already have yearly_percentage:", this.props.yearly_percentage);
    }
  }



  render() {
    // const { total_days, yearly_present } = this.state;
    // const yearly_percentage =
    //   (yearly_present / (total_days - this.state?.total_holiday?.length)) * 100;
    // console.log("this.props.", this.props.yearly_percentage);

    return (
      <>
        <SafeAreaView style={myStyle.container}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            ref={(ref) => {
              this.scrollListReftop = ref;
            }}
            style={[myStyle.container, { marginBottom: 0 }]}
          >
            {/* <Header
                        title={false}
                        onPressBack={this.onPressBack}
                    /> */}

            {this.props.students_details && (
              <View
                style={[
                  myStyle.myshadow,
                  {
                    backgroundColor: "white",
                    marginBottom: 10,
                    borderBottomLeftRadius: 20,
                    borderBottomRightRadius: 20,
                  },
                ]}
              >
                <View
                  style={[
                    {
                      padding: 8,
                      borderTopRightRadius: 20,
                      borderTopLeftRadius: 20,
                      backgroundColor: Colors.whiteText,
                    },
                  ]}
                >
                  <View style={{ flexDirection: "row", padding: 8 }}>
                    <TouchableOpacity
                      // onPress={this.onPressBack}
                      onPress={() => this.props.navigation.navigate('DashboardScreen')}

                      style={{
                        alignItems: "center",
                        marginRight: 12,
                        padding: 3,

                      }}
                    >
                      <Image
                        source={require("../../assets/back.png")}
                        style={{ height: 17, width: 17, resizeMode: "contain" }}
                      />
                    </TouchableOpacity>

                    {/* <Image
                      style={{
                        height: 70,
                        width: 70,
                        borderRadius: 20,
                         borderWidth: 0.5,       // Always show the border
                  borderColor: 'grey',
                      }}
                      source={{
                        uri: Student_image(
                          this.props.students_details.db_name.split(".")[0],
                          this.props.students_details.student_details[0]
                            ?.profile_pic
                        ),
                      }}
                    /> */}
                    {this.props?.students_details?.student_details[0]?.profile_pic ? (
                      <Image
                        style={{
                          height: 70,
                          width: 70,
                          borderRadius: 20,
                          borderWidth: 0.5,
                          borderColor: 'grey',
                        }}
                        source={{
                          uri: Student_image(
                            this.props.students_details.db_name.split('.')[0],
                            this.props.students_details.student_details[0]?.profile_pic
                          ),
                        }}
                      />
                    ) : (
                      <View
                        style={{
                          height: 70,
                          width: 70,
                          borderRadius: 20,
                          borderWidth: 0.5,
                          borderColor: 'grey',
                          justifyContent: 'center',
                          alignItems: 'center',
                          backgroundColor: '#E0E0E0', // optional light background
                        }}
                      >
                        <Text
                          style={{
                            fontSize: 28,
                            color: 'grey',
                            fontWeight: 'bold',
                            textAlign: 'center',
                          }}
                        >
                          {getInitials(
                            this.props.students_details.student_details[0]?.name || ''
                          )}
                        </Text>
                      </View>
                    )}


                    <View style={{ paddingHorizontal: 15, }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text
                          style={[
                            myStyle.textBold,
                            { fontSize: 14, color: "#28293D" },
                          ]}
                        >
                          {this.props.students_details.student_details[0]?.name}
                        </Text>
                        <Text
                          style={[
                            myStyle.textNormal,
                            { color: "#909090", fontSize: 12, marginLeft: 5 },
                          ]}
                        >
                          {/* {this.props.students_details?.school_details[0]?.address
                          .length > 20
                          ? this.props.students_details?.school_details[0]?.address.slice(
                              0,
                              20
                            ) + "..."
                          : this.props.students_details?.school_details[0]
                              ?.address} */}
                          {"ST" +
                            this.props.students_details?.student_details[0]?.id}
                        </Text>
                      </View>

                      <Text
                        style={[
                          myStyle.textNormal,
                          {
                            color: "#28293D",
                            fontSize: 12,
                            // paddingTop: 8,
                            // paddingBottom: 4.25,
                          },
                        ]}
                      >
                        {this.props.students_details?.school_details[0]?.name}
                      </Text>


                      <Text
                        style={{
                          fontSize: 11,
                          color: "rgba(0,0,0,0.6)",
                          fontFamily: Font.LAOUI_BOLD,
                          // paddingHorizontal: 5,
                          fontWeight: "700",
                          // marginRight:10
                        }}
                      >
                        {"2025-26"}
                      </Text>


                    </View>

                    <TouchableOpacity
                      style={{
                        position: "absolute",
                        right: 10,
                        top: 10,
                        // padding: 3,
                        borderColor: Colors.blue,
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >

                      <TouchableHighlight
                        underlayColor={"none"}
                        onPress={this.onPressNotification}
                      >
                        <Image
                          source={require("../../assets/notification.png")}
                          style={{
                            height: 22,
                            width: 22,
                            resizeMode: "contain",

                          }}
                        />
                      </TouchableHighlight>
                    </TouchableOpacity>
                  </View>

                  {/* Bottom row */}
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-around",
                      alignItems: "center",
                    }}
                  >
                    <View style={{ alignItems: "center" }}>
                      <Text
                        style={[
                          myStyle.textNormal,
                          { fontSize: 14, color: "#909090" },
                        ]}
                      >
                        {"Class"}
                      </Text>

                      <Text
                        style={[
                          myStyle.textBold,
                          { color: "#28293D", fontSize: 14 },
                        ]}
                      >
                        {
                          this.props.students_details?.student_details[0]
                            ?.promotion_table?.m_class?.class_name
                        }{" "}
                        {
                          this.props.students_details?.student_details[0]
                            ?.promotion_table?.class_sections_table?.section
                        }
                      </Text>
                    </View>
                    <View style={{ alignItems: "center" }}>
                      <Text
                        onPress={() => this.onPressCalandar()}
                        style={[
                          myStyle.textNormal,
                          { fontSize: 14, color: "#909090" },
                        ]}
                      >
                        {"Attendance"}
                      </Text>
                      <Text
                        onPress={() => this.onPressCalandar()}
                        style={[
                          myStyle.textBold,
                          { color: "#28293D", fontSize: 14 },
                        ]}
                      >
                        {isNaN(this.props?.yearly_percentage) ||
                          Math.round(this.props?.yearly_percentage) == 0
                          ? "-"
                          : Math.round(this.props?.yearly_percentage) + "%"}
                      </Text>
                    </View>

                    <View style={{ alignItems: "center" }}>
                      <Text
                        style={[
                          myStyle.textNormal,
                          { fontSize: 14, color: "#909090" },
                        ]}
                      >
                        {"Rank"}
                      </Text>
                      <Text
                        style={[
                          myStyle.textBold,
                          { color: "#28293D", fontSize: 14 },
                        ]}
                      >
                        {/* {this.props.students_details.rank} */}
                        {"I"}
                        { }
                      </Text>
                    </View>
                  </View>
                </View>

                <View
                  style={[
                    {
                      borderTopWidth: 1,
                      marginTop: 5,
                      marginBottom: 5,
                      borderTopColor: "#E9E9E9",
                      flexDirection: "row",
                      justifyContent: "space-around",
                      backgroundColor: "white",
                      borderBottomLeftRadius: 20,
                      borderBottomRightRadius: 20,
                    },
                  ]}
                >
                  <TouchableOpacity
                    onPress={this.onPressTimeTable}
                    // onPress={() => alert(this.props.students_details.name)}
                    style={{
                      flex: 1,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Text style={[myStyle.textBold, { fontSize: 13 }]}>
                      {"Time Table"}
                    </Text>
                  </TouchableOpacity>

                  <View
                    style={{ height: 40, width: 1, backgroundColor: "#E9E9E9" }}
                  />

                  <TouchableOpacity
                    onPress={() => this.onPressReport()}
                    style={{
                      flex: 1,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Text style={[myStyle.textBold, { fontSize: 13 }]}>
                      {"Report"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            <View style={{ marginHorizontal: 5, marginTop: 10 }}>
              <StudentDetailsOptionMemo
                title="Assignment"
                message="You can see the given assignment"
                onPress={() => this.props.navigation.navigate("AssignmentList")}
                leftIcon={require("../../assets/homework.png")}
                rightIcon={require("../../assets/next_button.png")}
                iconStyle={{ backgroundColor: "rgba(47, 128, 237, 0.2)" }}
                lefticonStyle={{ tintColor: "blue" }}
              />
              <StudentDetailsOptionMemo
                loader={this.state.isLoadingCalender}
                title="Academic Calendar"
                message="You can see the complete attendence details"
                onPress={() => this.onPressCalandar()}
                leftIcon={require("../../assets/attandence.png")}
                rightIcon={require("../../assets/next_button.png")}
                iconStyle={{ backgroundColor: "#F1F9ED" }}
              />
              <StudentDetailsOptionMemo
                title="Fees"
                message="You may check dues and undues"
                onPress={() => this.onPressFee()}
                leftIcon={require("../../assets/fee_details.png")}
                rightIcon={require("../../assets/next_button.png")}
                iconStyle={{ backgroundColor: "#F9EDED" }}
              />
              <StudentDetailsOptionMemo
                title="E-Learning"
                message="Explore learning on-the-go with our E-learning menu!"
                onPress={() => this.onPressElearning()}
                leftIcon={require("../../assets/elearning.png")}
                rightIcon={require("../../assets/next_button.png")}
                iconStyle={{ backgroundColor: "rgba(47, 128, 237, 0.2)" }}
              />
              <StudentDetailsOptionMemo
                title="Exam Schedule"
                message="Please review your exam schedules"
                onPress={() => this.props.navigation.navigate("ExamSchedule")}
                leftIcon={require("../../assets/exam.png")}
                rightIcon={require("../../assets/next_button.png")}
                iconStyle={{ backgroundColor: "rgba(47, 128, 237, 0.2)" }}
                lefticonStyle={{ tintColor: "rgba(47, 128, 237, 2)" }}
              />
              <StudentDetailsOptionMemo
                title="Leave Application"
                message="Submit your leave application for approval"
                onPress={() =>
                  this.props.navigation.navigate("LeaveApplication")
                }
                leftIcon={require("../../assets/exit.png")}
                rightIcon={require("../../assets/next_button.png")}
                iconStyle={{ backgroundColor: "#F1F9ED" }}
                lefticonStyle={{ tintColor: "#6BB893" }}
              />

              <StudentDetailsOptionMemo
                title="Teachers"
                message="Teachers"
                onPress={() => this.onPressTeacher()}
                leftIcon={require("../../assets/trachers.png")}
                rightIcon={require("../../assets/next_button.png")}
                iconStyle={{ backgroundColor: "#EFEDF9" }}
              />
            </View>
          </ScrollView>
          {/* <NotificationFeedScreen /> */}
          {/* {
                    this.state.isLoadingCalender ?
                        <Loader />
                        : null
                } */}
        </SafeAreaView>
        <BottomNavigation
          navigation={this.props.navigation}
          isDashboard={true}
        />
      </>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  superscript: {
    fontSize: 12, // Adjust the font size as needed
    lineHeight: 20, // Adjust the line height to vertically position the superscript
    color: "green",
  },
  shadowColor: {
    shadowColor: "#000000", // Shadow color
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2, // Shadow opacity (0 to 1)
    shadowRadius: 5, // Shadow radius
  },
});

const mapStateToProps = (state) => {
  const common = state.indexReducer;
  const jas = state.indexReducerJaswant;
  return {
    students_details: common.students_details,
    totalTeacherCounts: jas.totalTeacherCounts,
    yearly_percentage: common.yearly_percentage
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      setEmptyWeek: () => setEmptyWeek(),
      setHolidayList: (list) => setHolidayList(list),
      setAtendanceList: (list) => setAtendanceList(list),
      settotalpayamount: (amt) => settotalpayamount(amt),
      hitGetAttendanceApi: (params) => hitGetAttendanceApi(params),
      setyearlypercentage: (per) => setyearlypercentage(per)
    },
    dispatch
  );
};
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(StudentDetailsScreen);
