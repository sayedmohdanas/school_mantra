import { useNavigation } from "@react-navigation/native";
import React, { useState, useEffect, useCallback } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../common/Colors";
import Constants, { Student_image, debugLog } from "../common/Constants";
import Font from "../common/Font";
import { getPrefs } from "../common/Prefs";
import BottomNavigation from "../components/BottomNavigation";
import { CustomeButtton } from "../components/CustomeButtton";
import { Loader } from "../components/Loader";
import {
  hitGetDashboardApi,
  hitNotification,
} from "../redux_store/actions/indexActionApi";
import { setSignupName, setUserId } from "../redux_store/actions/indexActions";
import {
  setFeed,
  setLoginInfo,
  setNotification,
  setSessionYear,
  setStudentDetails,
  setStudentDetailsList,
  setTotalTeacherCount,
} from "../redux_store/actions/indexActionsJaswant";
import StudentDetailsRow from "../row_component/StudentDetailsRow";
import { SafeAreaView } from "react-native-safe-area-context";
const DashboardScreen = ({
  isLoading,
  loginInfo,
  setStudentDetailsList,
  setStudentDetails,
  setUserId,
  hitGetDashboardApi,
  setTotalTeacherCount,
  hitNotification,
  setNotification,
  setFeed,
  setSignupName,
  setLoginInfo,
  studentsList,
}) => {
  const [isDashboardLoading, setIsDashboardLoading] = useState(false);
  const [data, setData] = useState([]); // Initialize the state with an empty array
  const navigation = useNavigation();


  useEffect(() => {
    fetchData();
    getPrefs("name").then((value) => {
      if (value != undefined) {
        setSignupName(value);
      }
    });
    getPrefs("loginInfo").then((value) => {
      if (value != undefined) {
        setLoginInfo(JSON.parse(value));
      }
    });
    getPrefs("student_login")
      .then((_res) => {


       })
      .catch((err) => {
        debugLog(err);
      });
  }, []);

  const fetchData = useCallback(async () => {
    // Alert.alert('hi')
    const value = await getPrefs("user_id");
    console.log('check===async===value=====>>',value);
    
    // if (value != undefined) {
    setUserId(value);
    let params = {
      session_data: {
        session_year: "2025-26",
      },
    };

    setIsDashboardLoading(true);
//     hitGetDashboardApi(params)
//       .then((res) => {
// console.log('student===res.school.student_detail------->>>>>', res.school.student_detail);

//         setStudentDetailsList(res.school.student_detail);
//         setTotalTeacherCount(res.school.total_teachers);
//         setIsDashboardLoading(false);
//         onNotification();
//       })
//       .catch((err) => {
//         debugLog(err);
//       });login
hitGetDashboardApi(params)
        console.log('param==>>>>',params)

  .then((res) => {
    console.log('✅ Full API response:', res); // <== ADD THIS LINE

    console.log('student===res.school.student_detail-------x>>>>>', res);

    setStudentDetailsList(res.school.student_detail);
    setTotalTeacherCount(res.school.total_teachers);
    setIsDashboardLoading(false);
    onNotification();
  })
  .catch((err) => {
    debugLog('❌ API ERROR:', err);
  });
    // }
  }, []);


  const onPressStudent = useCallback((data_row) => {
    console.log('student===detail------->>>>>',data_row);
    
    setStudentDetails(data_row);
    navigation.navigate("StudentDetailsScreen");
  }, []);

  const onNotification = useCallback(() => {
    let params = {
      school: {
        class: 1,
        session_year: "21-22",
      },
    };

    hitNotification(params).then((res) => {
      setNotification(res.school.notification);
      setFeed(res.school.feed);
    });
  }, []);

  const renderHeader = useCallback(() => {
    return (
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>
          {"Welcome "}
          {loginInfo.user_name + ","}
        </Text>
        <Text style={styles.subHeaderText}>{"Student's Details"}</Text>
      </View>
    );
  }, [loginInfo]);

  const renderItem = useCallback(({ item }) => {
    console.log('log===========================>>>>>>................',item);
    return (
      <>
        <StudentDetailsRow
          profile_pic={
            Student_image(
              item?.db_name?.split(".")[0],
              item?.student_details[0]?.profile_pic
            ) + '?=' + new Date()
          }
          student_name={item?.student_details[0]?.name}
          classname={
            item?.student_details[0]?.promotion_table?.m_class?.class_name
          }
          school_name={item?.school_details[0]?.name}
          section={
            item?.student_details[0]?.promotion_table?.class_sections_table
              ?.section
          }
          onPress={() => {
            onPressStudent(item);
          }}
        />


      </>
    );
  }, []);

  const onAddStudent = useCallback(() => {
    // navigation.navigate('AddStudentScreen');
  }, []);
  const url_settings = "demoapp://TeacherScreen/20";
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", async () => {
      getPrefs("student_login").then(async (res) => {
        const parsedData = JSON.parse(res);
        console.log('parsed-data=====>>>>',parsedData);
        
        setData(parsedData);
      });
    });
    // Return the function to unsubscribe from the event so it gets removed on unmount
    return unsubscribe;
  }, [navigation]);
  {
    /* <TouchableOpacity
              onPress={() =>
                // navigation.navigate('NotificationScreen')
                Linking.openURL(url_settings)
              }
              style={styles.notificationButton}>
              <Image
                source={require('../../assets/notification.png')}
                style={styles.notificationIcon}
              />
            </TouchableOpacity> */
  }
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, backgroundColor: "#F8FAFF" }}>
        <View style={styles.header}>
          <Text style={styles.appTitle}>
            {"School"}
            <Text style={styles.appSubtitle}>{" App"}</Text>
          </Text>
          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => {
                onAddStudent();
              }}
            >
              <Image
                source={require("../../assets/plus.png")}
                style={styles.plusIcon}
              />
            </TouchableOpacity>
          </View>
        </View>
        <FlatList
          contentContainerStyle={styles.flatListContainer}
          data={data}
          keyExtractor={(_item, index) => index.toString()}
          renderItem={renderItem}
          // ListHeaderComponent={renderHeader}
          ListFooterComponent={() => {
            return (
              <View style={{ marginHorizontal: 20 }}>
                <CustomeButtton
                  onPress={() => {
                    navigation.navigate("LoginScreen");
                  }}
                  title="Add Another Account"
                  style={{ marginTop: 30 }}
                />
                <View></View>
              </View>
            );
          }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    marginTop: 10,
    paddingHorizontal: 15,
  },
  headerText: {
    fontSize: 22,
    color: "#000D83",
    fontWeight: "bold",
  },
  subHeaderText: {
    fontSize: 15,
    marginTop: 44,
    marginBottom: 10,
    color: "#909090",
    fontWeight: "bold",
  },
  header: {
    height: 50,
    backgroundColor: Colors.backgroundColor,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: 15,
  },
  appTitle: {
    fontSize: 18,
    fontFamily: Font.Montserrat,
    fontWeight: "bold",
    color: "#000000",
  },
  appSubtitle: {
    fontSize: 16,
    fontFamily: Font.Montserrat,
    fontWeight: "normal",
  },
  headerActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  notificationButton: {
    marginRight: 20,
    padding: 10,
  },
  notificationIcon: {
    height: 24,
    width: 24,
    resizeMode: "contain",
  },
  plusIcon: {
    height: 24,
    width: 24,
    resizeMode: "contain",
  },
  flatListContainer: {
    paddingBottom: 50,
  },
  itemContainer: {
    flexDirection: "row",
    marginHorizontal: 14,
    flex: 1,
    marginVertical: 7,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    alignItems: "center",
    backgroundColor: Colors.whiteText,
  },
  itemContent: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.whiteText,
  },
  itemImage: {
    height: 55,
    width: 55,
    resizeMode: "contain",
    borderRadius: 10,
  },
  itemInfoContainer: {
    paddingHorizontal: 15,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "bold",
  },
  itemInfo: {
    color: Colors.textColor,
    fontSize: 12,
  },
  loaderContainer: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0008",
    elevation: 10,
    position: "absolute",
  },
  loaderContent: {
    borderRadius: 10,
    backgroundColor: "white",
    height: 200,
    width: 300,
    justifyContent: "center",
    alignItems: "center",
  },
  loaderText: {
    fontSize: 14,
    color: Colors.textColor,
  },
});

const mapStateToProps = (state) => {
  const { isLoading, loginInfo, user_id, students_list, signup_name } =
    state.indexReducer;

  return {
    isLoading,
    loginInfo,
    user_id,
    students_list,
    signup_name,
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      setStudentDetailsList: (list) => setStudentDetailsList(list),
      setStudentDetails: (details) => setStudentDetails(details),
      setUserId: (id) => setUserId(id),
      hitGetDashboardApi: (params) => hitGetDashboardApi(params),
      setTotalTeacherCount: (counts) => setTotalTeacherCount(counts),
      setSessionYear: (year) => setSessionYear(year),
      hitNotification: (param) => hitNotification(param),
      setNotification: (list) => setNotification(list),
      setFeed: (feed) => setFeed(feed),
      setSignupName: (name) => setSignupName(name),
      setLoginInfo: (info) => setLoginInfo(info),
    },
    dispatch
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(DashboardScreen);
