import React, { Component } from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  FlatList,
  ActivityIndicator,
  Dimensions,
  ScrollView,
} from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../common/Colors";
import Constants, { debugLog, getCurrentSession } from "../common/Constants";
import { myStyle } from "../common/myStyle";
import { Loader } from "../components/Loader";
import WeaklyCalenderComponent from "../components/WeaklyCalenderComponent";
import { setTimeTableList } from "../redux_store/actions/indexActionAkshita";
import { hitGetTimetableApi } from "../redux_store/actions/indexActionApi";
import TimeTableRow from "../row_component/TimeTableRow";
import CenterModal from "./CenterModal";
class LectureTimeTableScreen extends Component {
  constructor(props) {
    super(props);
    this.flatListRef = React.createRef();
    this.state = { weekIndex: 0, data: [], modalVisible: false, loader: false, modal_data: [] };
  }
  onPressBack = () => {
    this.props.navigation.goBack();
  };
  async _get_data() {
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };
    this.setState({ loader: true })
    let bodyContent = JSON.stringify({
      db_name: this.props.students_details?.db_name.split(".")[0],
      class_id: this.props.students_details?.student_details[0]?.promotion_table?.m_class?.id,
      section_id: this.props.students_details?.student_details[0]?.promotion_table
        ?.class_sections_table?.id,
      session: this.props.students_details?.session_resp[0]?.session_year,
    });
    let response = await fetch(Constants.API_NODE_URL + "get-st-time-table", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    }).finally(() => {
      this.setState({ loader: false })
    })
    let data = await response.json();
    if (data) {
      // console.log("data.result",data.result);

      this.setState({ data: this.groupDataByDay(data.result) });
      this.setState({ loader: false })
    } else {
      this.setState({ loader: false })
    }
  }
  componentDidMount() {
    // let params = {
    //   school: {
    //     class: 1,
    //   },
    // };

    // this.props.hitGetTimetableApi(params).then((res) => {
    //   // debugLog('timetable', res.school);

    //   // if (res.school.status == 1) {
    //   this.props.setTimeTableList(res.school);
    //   // }
    // });
    this._get_data();
  }
  transformData(inputData) {
    const dayMapping = {};
    inputData.result.forEach((item) => {
      Object.keys(item).forEach((key) => {
        if (
          key !== "id" &&
          key !== "class_id" &&
          key !== "section_id" &&
          key !== "session" &&
          key !== "shift_id" &&
          key !== "createdAt" &&
          key !== "updatedAt"
        ) {
          if (item[key] === "TRUE") {
            if (!dayMapping[key]) {
              dayMapping[key] = [];
            }
            dayMapping[key].push({
              subject_name: item.subject_name,
              subject_timing: item.time_period,
            });
          }
        }
      });
    });
    // Create the desired data structure
    const days_list = Object.keys(dayMapping).map((day_name) => ({
      day_name,
      timetable_list: dayMapping[day_name],
    }));
    return { days_list };
  }
  // to display timetable list
  _renderItem = (dataItem) => {
    return (
      <>
        <View style={{ width: Dimensions.get("window").width, marginBottom: 10 }}>
          {this.state.data[dataItem.index]?.data.map((e, i) => {
            return (
              <>
                <TimeTableRow onPress={(e) => {
                  if (e?.description) {
                    this.openModal()
                    this.setState({ modal_data: e })
                  }
                }} db_name={this.props.students_details?.db_name.split(".")[0]} data_row={e} key={i} />
              </>
            );
          })}
        </View>
      </>
    );
  };
  // for timetable heading
  renderHeader = (data) => {
    return (
      <>
        <View style={{ paddingLeft: 20, marginVertical: 12, marginLeft: 5 }}>
          <Text
            style={[
              myStyle.textBold,
              { fontSize: 14, color: Colors.textColor },
            ]}
          >
            {new Date().toDateString()}
          </Text>
        </View>
      </>
    );
  };
  // to get the day index
  onSetIndex = (index) => {
    this.setState({ weekIndex: index });
  };
  scrollFlatListToIndex = (index) => {
    if (this.flatListRef.current) {
      this.setState({ weekIndex: index });
      this.flatListRef.current.scrollToIndex({ index, animated: true });
    }
  };
  onViewableItemsChanged = ({ viewableItems }) => {
    if (viewableItems.length > 0) {
      this.setState({ weekIndex: viewableItems[0].index });
    } else {
      // No items are currently in view
      // setCurrentVisibleIndex(null);
    }
  };
  viewabilityConfig = {
    itemVisiblePercentThreshold: 90, // Adjust as needed
  };

  // groupDataByDay(data) {
  //   const dayWiseData = {};
  //   console.log('data==>', data)

  //   data.forEach((item) => {
  //     const { days, ...rest } = item;

  //     if (dayWiseData[days]) {
  //       dayWiseData[days].push(rest);
  //     } else {
  //       dayWiseData[days] = [rest];
  //     }
  //   });

  //   console.log('data wise data==>', dayWiseData)

  //   const dayWiseArray = Object.keys(dayWiseData).map((day) => ({
  //     day: day,
  //     data: dayWiseData[day].sort((a, b) => {
  //       // Extract the start time (before " - ") and convert to hours and minutes
  //       const [aStart] = a.time_period.split(' - ');
  //       const [bStart] = b.time_period.split(' - ');

  //       const [aHours, aMinutes] = aStart.split(':').map(Number);
  //       const [bHours, bMinutes] = bStart.split(':').map(Number);

  //       return aHours - bHours || aMinutes - bMinutes;
  //     }),
  //   }));

  //   return dayWiseArray;
  // }


 groupDataByDay(data) {
    const daySequence = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat",]; // Correct day order
  
    const dayWiseData = {}; // Initialize object to group data by day
  
    // Step 1: Group data by days
    data.forEach((item) => {
      const { days, ...rest } = item;
  
      if (dayWiseData[days]) {
        dayWiseData[days].push(rest);
      } else {
        dayWiseData[days] = [rest];
      }
    });
  
    console.log("Day-wise data:", dayWiseData);
  
    // Step 2: Create an ordered array based on daySequence, including missing days
    const dayWiseArray = daySequence.map((day) => ({
      day: day,
      data: dayWiseData[day] ? dayWiseData[day].sort((a, b) => {
        // Sort data within a day by time_period
        const [aStart] = a.time_period.split(" - ");
        const [bStart] = b.time_period.split(" - ");
  
        const [aHours, aMinutes] = aStart.split(":").map(Number);
        const [bHours, bMinutes] = bStart.split(":").map(Number);
  
        return aHours - bHours || aMinutes - bMinutes; // Sort by hours, then minutes
      }) : [], // Add an empty array if the day has no data
    }));
  
    console.log("Ordered Day-wise Array:", dayWiseArray);
  
    return dayWiseArray;
  }
  


  openModal = () => {
    this.setState({ modalVisible: true })
  };
  closeModal = () => {
    this.setState({ modalVisible: false })
  };
  render() {

    const { data, modalVisible } = this.state;
    console.log("data", data);

    try {
      return (
        <SafeAreaView style={styles.container}>
          <WeaklyCalenderComponent
            navigation={this.props.navigation}
            setIndex={this.onSetIndex}
            index={this.state.weekIndex}
            total_days={data}
            getIndex={(e) => {
              this.scrollFlatListToIndex(e);
            }}
            year={this.props.students_details?.session_resp[0]?.session_year}
          />
          <ScrollView contentContainerStyle={{ marginVertical: 5, }}>
            <FlatList
              ref={this.flatListRef}
              data={data}
              renderItem={this._renderItem}
              showsHorizontalScrollIndicator={false}
              horizontal
              onViewableItemsChanged={this.onViewableItemsChanged}
              viewabilityConfig={this.viewabilityConfig}
              pagingEnabled
            />
          </ScrollView>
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

          {this.state.loader ? <Loader /> : null}
          {this.state.modal_data && <CenterModal time={this.state.modal_data?.time_period} isVisible={modalVisible} closeModal={this.closeModal} title={this.state.modal_data?.m_subject_table?.subject} description={this.state.modal_data?.description} />}
          {/* <View style={{height:200,width:200,backgroundColor:"red"}}>
<Image source={{uri:"https://images.unsplash.com/photo-1701600713610-0f724c65168d"}} style={StyleSheet.absoluteFillObject} />
        </View> */}
        </SafeAreaView>

      );
    } catch (error) {
      debugLog(error);
    }
  }
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.backgroundColor,
    flex: 1,
  },
});

const mapStateToProps = (state) => {
  let common = state.indexReducer;
  let akshita = state.indexReducerAkshita;

  return {
    days_list: akshita.days_list,
    isLoading: common.isLoading,
    students_details: common.students_details,
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      setTimeTableList: (timetable_list) => setTimeTableList(timetable_list),
      hitGetTimetableApi: (params) => hitGetTimetableApi(params),
    },
    dispatch
  );
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(LectureTimeTableScreen);
