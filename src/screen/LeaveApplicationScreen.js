import React, { useCallback, useEffect, useState } from "react";
import Header from "../components/Header";
import Colors from "../common/Colors";
import {
  SafeAreaView,
  View,
  TouchableOpacity,
  Text,
  Image,
  TouchableHighlight,
  TextInput,
  Alert,
  FlatList,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Font from "../common/Font";
import { myStyle } from "../common/myStyle";
import SelectDropdown from "react-native-select-dropdown";
import { Dropdown } from 'react-native-element-dropdown';

import DateTimePickerModal from "react-native-modal-datetime-picker";
import { CustomeButtton } from "../components/CustomeButtton";
import {
  UpperCase,
  calculateDateDifference,
  errorToast,
  formatDateToDDMMYYYY,
  infoToast,
  sanitizeDescription,
} from "../common/CommonFunction";
import Constants, { debugLog } from "../common/Constants";
import { useSelector } from "react-redux";
import { Loader } from "../components/Loader";
import SuccessModal from "../components/SuccessModal";
import { ErrorToast } from "react-native-toast-message";
const LeaveApplicationScreen = () => {
  const redux_data = useSelector((state) => state.indexReducer);
  const navigation = useNavigation();
  const [data, setdata] = useState([]);
  const [isLoader, setisLoader] = useState(false);
  const [leave, setleave] = useState(true);
  const [status, setstatus] = useState(false);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [toDatePickerVisible, settoDatePickerVisibility] = useState(false);
  const [fromdate, setfromdate] = useState(new Date());
  const [todate, settodate] = useState(new Date());
  const [reason, setreason] = useState(0);
  const [desc, setdesc] = useState("");
  const handle_segment = () => {
    if (leave) {
      setstatus(true);
      setleave(false);
    } else {
      setstatus(false);
      setleave(true);
    }
  };
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };
  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };
  const handleConfirm = (date) => {
    setfromdate(date);
    hideDatePicker();
  };
  const toshowDatePicker = () => {
    settoDatePickerVisibility(true);
  };
  const tohideDatePicker = () => {
    settoDatePickerVisibility(false);
  };
  const tohandleConfirm = (date) => {
    settodate(date);
    tohideDatePicker();
  };
  const handleSelect = (e, i) => {
    setreason(i);    
    setdesc(e)
  };
  // const onSubmit = async () => {
  //       Alert.alert('hello-first')
  //      Alert.alert(reason)
  //   if (reason == 0) {
  //    errorToast('Error', 'Please select a reason for leave.');

  //     return false;
  //   }
  //   Alert.alert('hello')
  //   const params = {
  //     leave_from: fromdate,
  //     leave_to: todate,
  //     leave_purpose: reason,
  //     description: sanitizeDescription(desc),
  //     reg_no: redux_data.students_details.student_details[0].id,
  //     session_data: {
  //       db_name: redux_data.students_details.db_name.split(".")[0],
  //       session_year: "2023-24",
  //     },
  //   };
  //   // setisLoader(true);
  //   let headersList = {
  //     Accept: "*/*",
  //     "User-Agent": "Thunder Client (https://www.thunderclient.com)",
  //     "Content-Type": "application/json",
  //   };
  //   let response = await fetch(Constants.API_NODE_URL + "create-st-leaves", {
  //     method: "POST",
  //     body: JSON.stringify(params),
  //     headers: headersList,
  //   });
  //   let data = await response.json();
  //   if (data.status == 1) {
  //     setisLoader(false);
  //     handle_segment();
  //     Get_Leave_req_list();
  //   } else {
  //     setisLoader(false);
  //     Alert.alert("Some Error Occured");
  //   }
  // };
  const onSubmit = async () => {
  try {
    // Alert.alert('hello-first');
    // Alert.alert(String(reason)); // Ensure string

    if (reason == 0) {
      errorToast('Error', 'Please select a reason for leave.');
      return;
    }

    // Alert.alert('hello');

    const params = {
      leave_from: fromdate,
      leave_to: todate,
      leave_purpose: reason,
      description: sanitizeDescription(desc),
      reg_no: redux_data.students_details.student_details[0].id,
      session_data: {
        db_name: redux_data.students_details.db_name.split(".")[0],
        session_year: "2025-26",
      },
    };

    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };
console.log("Params being sent:", params);

    let response = await fetch(
      Constants.API_NODE_URL + "create-st-leaves",
      {
        method: "POST",
        body: JSON.stringify(params),
        headers: headersList,
      }
    );

    let data = await response.json();
console.log("API Response:", data);

    if (data.status == 1) {
      setisLoader(false);
      handle_segment();
      Get_Leave_req_list();
    } else {
      setisLoader(false);
      Alert.alert("Some Error Occurred");
    }
  } catch (error) {
    setisLoader(false);
    console.error("Submit Error:", error);
    Alert.alert("Error", error?.message || "Unknown error occurred");
  }
};

  
  const Get_Leave_req_list = async () => {
    setisLoader(true)
    const params = {
      leave_from: fromdate,
      leave_to: todate,
      leave_purpose: reason,
      description: sanitizeDescription(desc),
      reg_no: redux_data.students_details.student_details[0].id,
      session_data: {
        db_name: redux_data.students_details.db_name.split(".")[0],
        session_year: redux_data.students_details?.session_year,
      },
    };
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };
    let response = await fetch(Constants.API_NODE_URL + "get-st-leaves", {
      method: "POST",
      body: JSON.stringify(params),
      headers: headersList,
    });
    let data = await response.json();
    setisLoader(false)
    setdata(data);
  };

  // const count_days = useCallback(() => {
  //   const timeDifferenceMilliseconds = todate - fromdate;
  //   const timeDifferenceDays =
  //     timeDifferenceMilliseconds / (1000 * 60 * 60 * 24);
  //   return timeDifferenceDays == 0 ? 1 : Math.round(timeDifferenceDays);
  // }, [todate]);
  const count_days = useCallback(() => {
  const start = new Date(fromdate);
  const end = new Date(todate);

  // Reset hours/minutes/seconds to compare only dates
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  const timeDifferenceMilliseconds = end - start;
  const timeDifferenceDays = timeDifferenceMilliseconds / (1000 * 60 * 60 * 24);

  return timeDifferenceDays === 0 ? 1 : timeDifferenceDays + 1;
}, [fromdate, todate]);

  const reasonList = [
  { label: 'Not feeling well', value: 'Not feeling well' },
  { label: 'Going out of station', value: 'Going out of station' },
  { label: 'Fever', value: 'Fever' },
  { label: 'Family Function', value: 'Family Function' },
  { label: 'Other', value: 'Other' },
];
  const ListHeaderComponent = useCallback(() => {
    return (
      <>
        {leave && (
          <>
            <View style={{ flex: 1 }}>
              <View style={{ marginHorizontal: 16, marginVertical: 16 }}>
                <View style={{ flex: 1, flexDirection: "row" }}>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        fontSize: 12,
                        color: "#000000",
                        fontWeight: "700",
                        fontFamily: Font.Roboto,
                        paddingBottom: 10,
                      }}
                    >
                      {"From"}
                    </Text>
                    <View
                      style={{
                        height: 38,

                        backgroundColor: "white",
                        borderWidth: 1,
                        borderColor: "#E8E8E8",
                        borderRadius: 7,
                      }}
                    >
                      <View style={{ flex: 1, flexDirection: "row" }}>
                        <View
                          style={{
                            flex: 1,
                            justifyContent: "center",
                            //   alignItems: "center",
                          }}
                        >
                          <Text
                            style={{
                              fontSize: 14,
                              color: "#000000",
                              fontWeight: "500",
                              textAlign: "left",
                              paddingLeft: 10,
                            }}
                          >
                            {formatDateToDDMMYYYY(fromdate)}
                          </Text>
                        </View>
                        <View
                          style={{
                            justifyContent: "center",
                            alignItems: "center",
                            borderLeftWidth: 1,
                            borderColor: "#E8E8E8",
                          }}
                        >
                          <TouchableHighlight
                            underlayColor={"none"}
                            onPress={showDatePicker}
                            style={{ marginHorizontal: 6, padding: 1 }}
                          >
                            <Image
                              source={require("../../assets/calendar.png")}
                              style={{ height: 18, width: 18 }}
                              resizeMode="contain"
                            />
                          </TouchableHighlight>
                        </View>
                      </View>
                    </View>
                  </View>
                  <View
                    style={{
                      flex: 0.12,
                      justifyContent: "center",
                      alignItems: "center",
                      marginTop: 20,
                      marginHorizontal: 10,
                    }}
                  >
                    <Image
                      source={require("../../assets/arrow-right.png")}
                      style={{ height: 25, width: 25 }}
                      resizeMode="contain"
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={{ flex: 1 }}>
                      <Text
                        style={{
                          fontSize: 12,
                          color: "#000000",
                          fontWeight: "700",
                          fontFamily: Font.Roboto,
                          textAlign: "left",
                          paddingBottom: 10,
                        }}
                      >
                        {"To"}
                      </Text>
                    </View>
                    <View
                      style={{
                        height: 38,

                        backgroundColor: "white",
                        borderWidth: 1,
                        borderColor: "#E8E8E8",
                        borderRadius: 7,
                      }}
                    >
                      <View style={{ flex: 1, flexDirection: "row" }}>
                        <View
                          style={{
                            flex: 1,
                            justifyContent: "center",
                            //   alignItems: "center",
                          }}
                        >
                          <Text
                            style={{
                              fontSize: 14,
                              color: "#000000",
                              fontWeight: "500",
                              textAlign: "left",
                              paddingLeft: 10,
                            }}
                          >
                            {formatDateToDDMMYYYY(todate)}
                          </Text>
                        </View>
                        <View
                          style={{
                            justifyContent: "center",
                            alignItems: "center",
                            borderLeftWidth: 1,
                            borderColor: "#E8E8E8",
                          }}
                        >
                          <TouchableHighlight
                            underlayColor={"none"}
                            onPress={toshowDatePicker}
                            style={{ marginHorizontal: 6, padding: 1 }}
                          >
                            <Image
                              source={require("../../assets/calendar.png")}
                              style={{ height: 18, width: 18 }}
                              resizeMode="contain"
                            />
                          </TouchableHighlight>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </View>
            <View style={{ marginHorizontal: 16 }}>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 12,
                    color: "#333",
                    fontWeight: "700",
                    fontFamily: Font.Roboto,
                    textAlign: "left",
                    paddingLeft: 10,
                    paddingVertical: 4,
                  }}
                >
                  {"Day(s)"}
                </Text>
                <View
                  style={{
                    marginHorizontal: 7,
                    borderRadius: 7,
                    borderWidth: 1,
                    borderColor: "#E8E8E8",
                    width: 60,
                    marginVertical: 4,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text style={{ padding: 7, color: "#000000" }}>
                    {count_days()}
                  </Text>
                </View>
              </View>
            </View>
            <View style={{ marginHorizontal: 16, marginVertical: 10 }}>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 12,
                    color: "#333",
                    fontWeight: "700",
                    fontFamily: Font.Roboto,
                    textAlign: "left",
                    paddingLeft: 10,
                    paddingVertical: 4,
                  }}
                >
                  {"Leave Type"}
                </Text>
                <View style={{ flex: 1, marginHorizontal: 10 }}>
                  {/* <SelectDropdown
                    // // defaultButtonText="Select Reason"
                    // dropdownPosition="bottom"
                    buttonTextStyle={{
                      fontSize: 12,
                      textAlign: "left",
                      color: "#000000",
                    }}
                    buttonStyle={{
                      height: 45,
                      width: "100%",
                      borderRadius: 10,
                      backgroundColor: "#FFFFFF",
                      borderWidth: 1,
                      borderColor: "#E8E8E8",
                    }}
                    renderDropdownIcon={() => {
                      return (
                        <Image
                          source={require("../../assets/downaro.png")}
                          style={{ height: 13, width: 13 }}
                          resizeMode="contain"
                        />
                      );
                    }}
                    data={[
                      "Not feeling well",
                      "Going out of station",
                      "Fever",
                      "Family Fumction",
                      "Other",
                    ]}
                    rowStyle={{
                      borderBottomWidth: 1,
                      borderColor: "#E8E8E8",
                      backgroundColor: "#FFFFFF",
                      borderWidth: 1,
                      shadowColor: "#010109",
                      shadowOffset: {
                        width: 0,
                        height: 1.8,
                      },
                      shadowOpacity: 0.1, // Shadow opacity (0 to 1)
                      shadowRadius: 4, // Shadow radius
                    }}
                    dropdownOverlayColor="transparent"
                    dropdownStyle={{ borderRadius: 10, elevation: 4 }}
                    rowTextStyle={{
                      fontSize: 12,
                      textAlign: "left",
                      color: "#000000",
                    }}
                    onSelect={handleSelect}
                    selectedRowStyle={{ backgroundColor: "#F6F7FF" }}
                  /> */}
  <Dropdown
  style={{
    height: 45,
    borderColor: '#E8E8E8',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF',
  }}
  placeholderStyle={{
    fontSize: 12,
    color: '#000000',
  }}
  selectedTextStyle={{
    fontSize: 12,
    color: '#000000',
  }}
  iconStyle={{
    width: 13,
    height: 13,
  }}
  data={reasonList}
  labelField="label"
  valueField="value"
  placeholder="Select Reason"
  value={reason}
  onChange={(item) => {
    setreason(item.value); // both label & value are same
    setdesc(item.value);   // if you want to copy to desc as well
  }}
  renderRightIcon={() => (
    <Image
      source={require('../../assets/downaro.png')}
      style={{ height: 13, width: 13 }}
      resizeMode="contain"
    />
  )}
/>

                </View>
              </View>
            </View>
            <View style={{ marginHorizontal: 16, marginVertical: 10 }}>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 12,
                    color: "#333",
                    fontWeight: "700",
                    fontFamily: Font.Roboto,
                    textAlign: "left",
                    paddingLeft: 10,
                    paddingVertical: 4,
                  }}
                >
                  {"Description"}
                </Text>
                <View style={{ flex: 1, marginHorizontal: 10 }}>
                  <TextInput
                  value={desc}
                  onChangeText={(e) => setdesc(e)}
                    placeholder="Enter Description"
                    placeholderTextColor={Colors.textColor}
                    style={{
                      height: 140,
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E8E8E8",
                      borderWidth: 1,
                      borderRadius: 10,
                      textAlignVertical: "top",
                      color: Colors.textColor,
                      padding:7,
                    }}
                    multiline
                  />
                </View>
              </View>
            </View>
          </>
        )}
      </>
    );
  }, [reason, leave, isLoader, todate, fromdate,desc]);
  // console.log('anas==>>>>0,0',data);
  
  return (
    <>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
        <Header
          onPressBack={() => {
            navigation.goBack("");
          }}
          title={UpperCase("Leave-Application")}
          style={{
            elevation: 4,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
            backgroundColor: Colors.whiteText,
            paddingVertical: 20,
            paddingHorizontal: 15,
          }}
        />
        <View>
          <CustomSegmentControl
            Leave={leave}
            Status={status}
            onPressLeave={handle_segment}
            onPressStatus={() => {
              handle_segment();
              Get_Leave_req_list();
            }}
          />
        </View>

        <FlatList
          data={data}
          ListHeaderComponent={ListHeaderComponent()}
          renderItem={({ item }) => {
            return (
              <>
                {!leave && (
                  <>
                    <StatusBox
                      created_at={item.createdAt}
                      reason_index={item.leave_purpose}
                      index={item.status}
                      from={item.leave_from}
                      to={item.leave_to}
                    />
                    {/* <StatusBox  created_at={item.createdAt}  reason_index={item.leave_purpose} index={2}/>
                    <StatusBox  created_at={item.createdAt}  reason_index={item.leave_purpose} index={1}/> */}
                  </>
                )}
              </>
            );
          }}
        />

        {leave && (
          <CustomeButtton
            onPress={onSubmit}
            title="Done"
            style={{ marginVertical: 16, marginHorizontal: 16 }}
          />
        )}
        <DatePick
          isDatePickerVisible={isDatePickerVisible}
          handleConfirm={handleConfirm}
          hideDatePicker={hideDatePicker}
          minimumDate={new Date()}
          date={fromdate}
        />
        <DatePick
          isDatePickerVisible={toDatePickerVisible}
          handleConfirm={tohandleConfirm}
          hideDatePicker={tohideDatePicker}
          minimumDate={new Date()}
          date={todate}
        />
      </SafeAreaView>
      {isLoader && <Loader />}
    </>
  );
};
const StatusBox = ({ index, created_at, reason_index,from,to }) => {
  const reason = [
    "Not feeling well",
    "Going out of station",
    "Fever",
    "Family Fumction",
    "Other",
  ];
  // const date1 = new Date(to);
  // const date2 = new Date(from);
  // const timeDifference = calculateDateDifference(date1, date2);  
    const fromDate = new Date(from);
  const toDate = new Date(to);
  const timeDifference = calculateDateDifference(fromDate, toDate);
  return (
    <>
      <View
        style={{
          height: 56,
          width: "100%",
          backgroundColor: "white",
          marginVertical: 20,
          marginHorizontal: 16,
        }}
      >
        <View style={{ flex: 1, flexDirection: "row" }}>
          <View
            style={{
              justifyContent: "center",
              marginHorizontal: 10,
              paddingTop: 10,
            }}
          >
            {index == 1 && (
              <Image
                source={require("../../assets/paid.png")}
                style={{ height: 25, width: 25 }}
                resizeMode="contain"
              />
            )}
            {index == 0 && (
              <Image
                source={require("../../assets/pending.png")}
                style={{ height: 25, width: 25 }}
                resizeMode="contain"
              />
            )}
            {index == 2 && (
              <Image
                source={require("../../assets/cross.png")}
                style={{ height: 25, width: 25 }}
                resizeMode="contain"
              />
            )}
          </View>
          <View style={{ flex: 1, marginHorizontal: 13 }}>
            <TouchableOpacity
              style={{
                backgroundColor: "#F2F3FF",
                borderRadius: 4,
                width: 55,
                marginBottom: 2,
              }}
            >
              <Text
                style={{
                  color: "#888888",
                  fontSize: 10,
                  fontWeight: "400",
                  fontFamily: Font.Roboto,
                  paddingVertical: 2,
                  textAlign: "center",
                }}
              >
                {index == 1 && "Approved"}
                {index == 2 && "Rejected"}
                {index == 0 && "Pending"}
              </Text>
            </TouchableOpacity>
            <View style={{}}>
              <Text
                style={{
                  color: "#28293D",
                  fontSize: 14,
                  fontWeight: "500",
                  fontFamily: Font.Roboto,
                  paddingVertical: 4,
                }}
              >
                {reason_index}
              </Text>
              {/* <Text
                style={{
                  color: "#909090",
                  fontSize: 11,
                  fontWeight: "400",
                  fontFamily: Font.Roboto,
                }}
              >
               
                {new Date(from).getDate()}{new Date(from).toLocaleString('default', { month: 'short' })}{" - "}{new Date(to).getDate()}{new Date(to).toLocaleString('default', { month: 'short' })}{" ("+timeDifference.days+")"}{"days"}
                {console.log('from=====>>>',from,'to======>>',to)}

              </Text> */}
                <Text
              style={{
                color: "#909090",
                fontSize: 11,
                fontWeight: "400",
                fontFamily: Font.Roboto,
              }}
            >
              {fromDate.getDate()}
              {fromDate.toLocaleString("default", { month: "short" })}{" - "}
              {toDate.getDate()}
              {toDate.toLocaleString("default", { month: "short" })}{" "}
              ({timeDifference.days} {timeDifference.days > 1 ? "days" : "day"})
            </Text>

            </View>
            <View
              style={{
                height: 1,
                backgroundColor: "#E9E9E9",
                marginVertical: 8,
                marginRight: 36,
              }}
            />
          </View>
        </View>
      </View>
    </>
  );
};
const CustomSegmentControl = ({
  Leave,
  Status,
  onPressLeave,
  onPressStatus,
}) => {
  return (
    <>
      <View
        style={[
          {
            flexDirection: "row",
            width: "90%",
            alignSelf: "center",
            backgroundColor: Colors.whiteText,
            borderWidth: 1,
            borderRadius: 12,
            borderColor: "#E0E0E0",
            marginTop: 18,
            borderWidth: 1,
          },
        ]}
      >
        <TouchableOpacity
          onPress={onPressLeave}
          style={{
            flex: 1,
            alignItems: "center",
            paddingVertical: 6,
            borderRadius: 5,
            justifyContent: "center",
            paddingHorizontal: 10,
            borderRadius: 12,
            backgroundColor: Leave ? Colors.blue : Colors.whiteText,
          }}
        >
          <Text
            style={[
              myStyle.textNormal,
              { color: Leave ? "white" : "black", fontSize: 13 },
            ]}
          >
            {"Leave request"}{" "}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onPressStatus}
          style={{
            flex: 1,
            alignItems: "center",
            paddingVertical: 6,
            borderRadius: 5,
            borderRadius: 12,
            justifyContent: "center",
            backgroundColor: Status ? Colors.blue : Colors.whiteText,
            paddingHorizontal: 15,
          }}
        >
          <Text
            style={[
              myStyle.textNormal,
              { color: Status ? "white" : "black", fontSize: 13 },
            ]}
          >
            {"Status"}{" "}
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};
const DatePick = ({
  date,
  isDatePickerVisible,
  handleConfirm,
  hideDatePicker,
  minimumDate,
}) => {
  return (
    <>
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
        minimumDate={minimumDate}
        date={date}
      />
    </>
  );
};
export default LeaveApplicationScreen;
