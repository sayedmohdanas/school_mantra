import React, {  useEffect, useState } from "react";
import {
  FlatList,
  ScrollView,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import SmoothPicker from "react-native-smooth-picker";
import Colors from "../common/Colors";
import { myStyle } from "../common/myStyle";
import Font from "../common/Font";
import Header from "../components/Header";
import Constants from "../common/Constants";
import { useSelector } from "react-redux";
import { Loader } from "../components/Loader";
import NoDataComponent from "../components/NoDataComponent";
function findClosestExamId(exams) {
  let closestExamId = null;
  let closestDateDiff = Infinity;

  exams.forEach(exam => {
    exam.exam_schedules.forEach(schedule => {
      const currentDate = new Date();
      const examDate = new Date(schedule.date_of_exam);

      // Calculate the difference in milliseconds
      const dateDiff = Math.abs(examDate - currentDate);

      // Update if the current exam is closer
      if (dateDiff < closestDateDiff) {
        closestDateDiff = dateDiff;
        closestExamId = schedule.exam_id;
      }
    });
  });

  return closestExamId;
}
const ExamSchedule = ({ navigation }) => {
  const onPressBack = () => {
    navigation.goBack();
  };
  const [active, setactive] = useState(0);
  const [data, setdata] = useState([]);
  const redux_data = useSelector((state) => state.indexReducer);
const [loader,setloader] = useState(false)
  // function transformData(originalData) {
  //   const transformedData = [];

  //   // Group the original data by exam_id
  //   const groupedData = originalData.reduce((acc, item) => {
  //     if (!acc[item.exam.id]) {
  //       acc[item.exam.id] = {
  //         id: item.exam.id,
  //         title: item.exam?.exam_name,
  //         exam_data: [],
  //       };
  //     }

  //     acc[item.exam.id].exam_data.push({
  //       title: item.m_subject_table.subject,
  //       date: new Date(item.date_of_exam).toLocaleDateString("en-US", {
  //         day: "2-digit",
  //         month: "2-digit",
  //         year: "numeric",
  //       }),
  //       time: `${item.starting_time_of_exam} - ${item.ending_time_of_exam}`,
  //     });

  //     return acc;
  //   }, {});

  //   // Convert the grouped data into an array
  //   for (const key in groupedData) {
  //     transformedData.push(groupedData[key]);
  //   }

  //   return transformedData;
  // }
  function _filter_data(data) {
    return data.filter((e) => {
      if (e.id == active) {
        return e;
      }
    });
  }
  const get_data = async () => {
    let headersList = {
      "Content-Type": "application/json",
    };
    let bodyContent = JSON.stringify({
      class_id:
        redux_data.students_details?.student_details[0]?.promotion_table
          ?.m_class?.id,
      session_data: {
        db_name: redux_data.students_details?.db_name.split(".")[0],
        session: redux_data.students_details?.session_resp[0]?.session_year,
      },
    });
    setloader(true)
    let response = await fetch(Constants.API_NODE_URL + "get-exam-scheme", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    });
    let data = await response.json();
    console.log(data);
    setactive(findClosestExamId(data))
    setdata(data)
    setloader(false)
  };
  useEffect(() => {
    get_data();
  }, []);
  return (
    <>
      <SafeAreaView style={[styles.container]}>
        <ScrollView>
          <View style={myStyle.container}>
            <Header
              onPressBack={() => onPressBack()}
              title="Exam Schedule"
              style={{
                backgroundColor: Colors.whiteText,
                paddingVertical: 16,
                paddingHorizontal: 15,
              }}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
      <View style={{ flex: 1, backgroundColor: "white" }}>
      <Scroller
          onSelectionChange={(e) => {
            setactive(e);
          }}
          _selected={active}
          test_data={data}       
        />
         <CustomTimeline data={_filter_data(data)[0]?.exam_schedules} loading={loader} />
         {loader && <Loader/>}
      </View>
    </>
  );
};
const Scroller = ({ onSelectionChange, test_data, _selected}) => {  
  const [selected, setSelected] = React.useState(0);
  function handleChange(index, item) {
    setSelected(index);
    onSelectionChange(item.id);
  }
  const Item = ({ selected, onPress, item }) => {
    const opacity = selected ? 1 : 0.5;
    const color = selected ? "#333333" : "#828282";
    return (
      <>
        <TouchableOpacity
          onPress={onPress}
          style={{
            justifyContent: "flex-end",
            height: 40,
            backgroundColor:selected && "#f1f1f1",
            borderBottomWidth: 2,
            borderColor: selected ? Colors.blue : "transparent",
            marginHorizontal: 10,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "700",
              paddingVertical: 7,
              fontFamily: Font.SourceSansPro,
              color: color,
              paddingHorizontal: 15,
            }}
          >
            {item.exam_name}
          </Text>
          
        </TouchableOpacity>
      </>
    );
  };
  const ItemToRender = ({ item, index }, indexSelected, vertical) => {
    const selected = index ===indexSelected;
    return (
      <>
        <Item
          selected={selected}
          index={index}
          item={item}
          onPress={() => {
            setSelected(index);
            onSelectionChange(item.id);
          }}
        />
      </>
    );
  };
  return (
    <>
      <View
        style={{
          width: "100%",
          borderBottomWidth: 1,
          borderColor: "#E9E9E9",
          backgroundColor: "#fff",
        }}
      >
        <SmoothPicker
          initialScrollToIndex={selected}
          onScrollToIndexFailed={() => {}}
          keyExtractor={(_, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          data={test_data}
          scrollAnimation
          onSelected={({ item, index }) => {
            handleChange(index, item);
          }}
          renderItem={(option) => ItemToRender(option, selected, true)}
          magnet
          decelerationRate={"fast"}
          showsHorizontalScrollIndicator={false}
          horizontal
        />
      </View>
    </>
  );
};

const CustomTimeline = ({ data ,loading}) => {
  return (
    <FlatList
      data={data}
      renderItem={({ item, index }) => (
        <>
          <View style={styles.timelineItem}>
            <View style={styles.circleContainer}>
              <View style={styles.circle}>
                <View
                  style={{
                    position: "absolute",
                    zIndex: 400,
                    height: 18,
                    width: 18,
                    borderRadius: 18,
                    backgroundColor: Colors.greenColor,
                  }}
                ></View>
              </View>
              <View
                style={{
                  height: data.length == 1 ? "70%" : "100%",
                  width: 1,
                  backgroundColor: "#BDBDBD",
                  position: "absolute",
                }}

              />

            </View>
            <View style={styles.timelineContent}>
              <Text style={styles.title}>
                {item?.m_subject_table?.subject}
                <Text
                  style={[
                    styles.date,
                    { fontSize: 10, color: Colors.textDarkColor },
                  ]}
                >
                  {"  (" + item.starting_time_of_exam + '-'+ item.ending_time_of_exam+ ")"}
                </Text>
              </Text>
              <Text style={styles.date}>
                {/* {format_Date(new Date(item.start_date))} */}
                {item.date_of_exam}
              </Text>
            </View>
          </View>
        </>
      )}
     ListEmptyComponent={!loading&&<NoDataComponent message="No Notifications Found"/>}

    />
    
  );
};
const styles = StyleSheet.create({
  timelineItem: {
    flexDirection: "row",
    // marginBottom: 20,
    // backgroundColor:"red"
    marginHorizontal: 28,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 24,
    backgroundColor: Colors.whiteText,
    zIndex: 100,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#BDBDBD",
  },
  circleContainer: {
    alignItems: "center",
    marginRight: 10,
    width: 22, // Adjust as needed for spacing
    justifyContent: "center",
  },
  timelineContent: {
    flex: 1,
    borderColor: "#E0E0E0",
    borderWidth: 1,
    padding: 7,
    borderRadius: 10,
    marginVertical: 16,
    marginRight: 20,
  },
  title: {
    marginBottom: 5,
    color: "#28293D",
    fontSize: 14,
    fontFamily: Font.Roboto,
    fontWeight: "700",
  },
  description: {
    marginBottom: 5,
    color: "red",
  },
  date: {
    color: "#909090",
    fontSize: 12,
    fontFamily: Font.Roboto,
    fontWeight: "600",
  },
});
export default ExamSchedule;
