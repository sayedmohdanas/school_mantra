import React, { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  Platform,
} from "react-native";
import { Calendar } from "react-native-calendars";
import ProgressCircle from "react-native-progress-circle";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../common/Colors";
import Constants, { debugLog } from "../common/Constants";
// import { myStyle } from "../common/myStyle";

import { CalendarHeader } from "../components/CalendarHeader";
import { HolidayRow } from "../row_component/HolidayRow";
import SmoothPicker from "react-native-smooth-picker";
import Font from "../common/Font";
import { filterActivitiesByMonth, format_Date } from "../common/CommonFunction";
import { Loader } from "../components/Loader";
import { myStyle } from "../common/myStyle";


const MyCalander = (props) => {
  const [is_attendance, setAttendance] = useState(true);
  const [is_holiday, setHoliday] = useState(false);
  const [selectedValue, setSelectedValue] = useState(new Date().getMonth() + 1);
  const [activity, setactivity] = useState([]);
  const [attendence_data, setattendance_data] = useState([]);
  const [total_days, setotal_days] = useState(0);
  const [yearly_present, setyear_present] = useState();
  const [monthly_present, setmonthly_present] = useState();
  const [loader, setloader] = useState(false);
  const [totalcurreattendance, settotalcurreattendance] = useState();
  const [month, setMont] = useState(new Date()); // I added +1 because getDate giving -1 value of current month like for december it's giving 11
  const [totalholidays, setotalholidays] = useState([]);
  const [total_absent, settoalabsent] = useState(0);
  const onPressBack = () => {
    props.navigation.goBack();
  };

  const onPressAttendance = () => {
    setAttendance(true);
    setHoliday(false);
  };

  const onPressHoliday = () => {
    setHoliday(true);
    setAttendance(false);
  };

  const _renderItem = (dataItem) => {
    return <HolidayRow data_row={dataItem.item} />;
  };
  function getMonthFromDate(dateString) {
    const date = new Date(dateString);
    return date.getMonth() + 1;
  }
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };
  function getFirstAndLastDateOfMonth(year, month) {
    const firstDate = new Date(year, month - 1, 1); // month is zero-based
    const lastDate = new Date(year, month, 0);

    return {
      firstDate: formatDate(firstDate),
      lastDate: formatDate(lastDate),
    };
  }
  const get_attendence = async (start_date, end_date) => {
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };

    let bodyContent = JSON.stringify({
      p_id: props.students_details.student_details[0].promotion_table.id,
      start_date: start_date,
      end_date: end_date,
      session_data: {
        db_name: props.students_details.db_name.split(".")[0],
        session_year: props.students_details?.session_resp[0]?.session_year,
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
  function isBetween(number, lowerBound, upperBound) {
    if (number == lowerBound) {
      return false;
    }
    if (number >= lowerBound && number <= upperBound) {
      return true;
    } else {
      return false;
    }
  }
  const uniqueset = (data) => {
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
  const get_total_activity = async () => {
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };
    let bodyContent = JSON.stringify({
      app: 1,
      session_data: {
        session_year: props.students_details?.session_resp[0]?.session_year,
        db_name: props.students_details.db_name.split(".")[0],
      },
    });
    let response = await fetch(Constants.API_NODE_URL + "get-school-activity", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    });
    let data = await response.json();
    console.log('response=====anas=======???>>>>>>>>>',data);
    
    return data;
  };
  const get_data = async () => {
    setloader(true);
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };
    let bodyContent = JSON.stringify({
      app: 1,
      session_data: {
        session_year: props.students_details?.session_resp[0]?.session_year,
        db_name: props.students_details.db_name.split(".")[0],
      },
    });
    let response = await fetch(Constants.API_NODE_URL + "get-school-activity", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    });
    let data = await response.json();

    setotalholidays(data.activity_resp);
    const start_date = new Date();
    start_date.setMonth(data?.school_schedule[0]?.session_from - 1);
    get_attendence(start_date, new Date())
      .then((res) => {
        const result = uniqueset(res);
        settotalcurreattendance(result);
      })
      .catch((err) => {
        debugLog(err);
      });
    settoalabsent(countDaysExcludingDays(start_date));
    if (
      isBetween(
        data?.school_schedule[0]?.session_to,
        data?.school_schedule[0]?.session_from,
        12
      )
    ) {
      const end_session = new Date(); // Get the current date
      end_session.setMonth(data?.school_schedule[0]?.session_to - 1);
      setotal_days(
        getDateCountExcludingWeekdays(start_date, end_session, [
          data?.school_schedule[0]?.week_off_to,
          data?.school_schedule[0]?.week_off_from,
        ])
      );
      get_attendence(start_date, end_session)
        .then((res) => {
          const total = uniqueset(res);
          if (total) {
            setyear_present(total.length);
          }
        })
        .catch((err) => {
          console.warn(err);
        });
    } else {
      const end_session = new Date(); // Get the current date
      end_session.setFullYear(end_session.getFullYear() + 1); // Add one year
      end_session.setMonth(data?.school_schedule[0]?.session_to - 1);

      setotal_days(
        getDateCountExcludingWeekdays(start_date, end_session, [
          data?.school_schedule[0]?.week_off_to,
          data?.school_schedule[0]?.week_off_from,
        ])
      );
      const { firstDate, lastDate } = getFirstAndLastDateOfMonth(
        new Date().getFullYear(),
        new Date().getMonth() + 1
      );
      get_attendence(firstDate, lastDate)
        .then((res) => {
          const total = uniqueset(res);
          if (total) {
            setmonthly_present(total.length);
          }
        })
        .catch((err) => {
          console.warn(err);
        });
      get_attendence(start_date, end_session)
        .then((res) => {
          const total = uniqueset(res);
          if (total) {
            setyear_present(total.length);
          }
        })
        .catch((err) => {
          console.warn(err);
        });
    }
    setactivity(
      data.activity_resp.map((item) => ({
        ...item,
        month: getMonthFromDate(item.start_date),
      }))
    );
    setloader(false);
  };
  const handleScrollerSelection = (selected) => {
    setSelectedValue(selected + 1);
  };
  const filter_data = (data) => {
    return data.filter((e) => {
      return e.month == selectedValue;
    });
  };
  function getMonthStartAndCurrentDate(tt) {
    const currentDate = tt;
    currentDate.setHours(0, 0, 0, 0); // Set the time to midnight to get the current date only

    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // Month is zero-based
    const day = String(currentDate.getDate()).padStart(2, "0");

    const currentFormatted = `${year}-${month}-${day}`;

    const monthStartDate = new Date(currentDate);
    monthStartDate.setDate(1); // Set the day of the month to 1 to get the start of the month

    const monthStartYear = monthStartDate.getFullYear();
    const monthStartMonth = String(monthStartDate.getMonth() + 1).padStart(
      2,
      "0"
    );
    const monthStartDay = "01"; // The start of the month is always the 1st day
    const monthStartFormatted = `${monthStartYear}-${monthStartMonth}-${monthStartDay}`;
    return {
      monthStart: monthStartFormatted,
      current: currentFormatted,
    };
  }

  useEffect(() => {
    const { monthStart, current } = getMonthStartAndCurrentDate(month);
    console.log("monthStart",monthStart);
    console.log("current",current);
    
    
    get_attendence(monthStart, current)
      .then(async (res) => {
        console.log("res",res);
        
        const total_activty = await get_total_activity();
        setattendance_data(
          convert_data(
            uniqueset(res),
            filterActivitiesByMonth(
              total_activty?.activity_resp,
              new Date(monthStart).getMonth() + 1
            )
          )
        );
      })
      .catch((err) => {
        debugLog(err);
      });
  }, [month]);
  useEffect(() => {
    get_data();
  }, []);
  const renderCustomArrow = (direction) => {
    return (
      <View>
        <Image
          source={require("../../assets/next_button.png")}
          style={{
            height: 10,
            width: 10,
            transform: [{ rotate: direction == "right" ? "0deg" : "180deg" }],
          }}
        />
      </View>
    );
  };

  // function convert_data(data, holidays) {
  //   const result = {};
  //   const { firstDate, lastDate } = getFirstAndLastDateOfMonth(
  //     month.getFullYear(),
  //     month.getMonth() + 1
  //   );
  //   const startOfMonth = new Date(firstDate);
  //   const currentDate = new Date(); // Use current date instead of lastDate to avoid marking future dates

  //   // Helper function to check if a date is a holiday
  //   const isHoliday = (dateString) => {
  //     return holidays.some(
  //       (holiday) =>
  //         holiday.start_date.split("T")[0] <= dateString &&
  //         holiday.end_date.split("T")[0] >= dateString
  //     );
  //   };

  //   for (
  //     let date = new Date(startOfMonth);
  //     date <= new Date(lastDate);
  //     date.setDate(date.getDate() + 1)
  //   ) {
  //     const dateString = date.toISOString().split("T")[0];
  //     const isSunday = date.getDay() == 0;

  //     // Default color: do not mark future dates as absent
  //     result[dateString] = {
  //       selectedColor: null, // No color for future dates
  //       selected: false, // Future dates are unmarked
  //     };

  //     // If the date is past or current, apply absent color or holiday color
  //     if (date <= currentDate) {
  //       result[dateString].selectedColor = "#FF0A0A"; // Mark past dates as absent
  //       result[dateString].selected = true;
  //     }

  //     // Always mark Sundays (even in future)
  //     if (isSunday) {
  //       result[dateString].selectedColor = Colors.orangeColor2;
  //       result[dateString].selected = true;
  //     }

  //     // If the date is a holiday, update the selectedColor to indicate a holiday
  //     const holidayEntry = holidays.find(
  //       (holiday) =>
  //         holiday.start_date.split("T")[0] == dateString &&
  //         !holiday.school_activity
  //     );

  //     if (holidayEntry || isHoliday(dateString)) {
  //       result[dateString].selectedColor = Colors.orangeColor2; // Customize holiday color
  //       result[dateString].holidayTitle = holidayEntry
  //         ? holidayEntry.title
  //         : null;
  //       result[dateString].selected = true;
  //     }

  //     // Check if there's an entry for this date in the data and override the colors if necessary
  //     const dataEntry = data.find((item) => item.present_date == dateString);
  //     if (dataEntry) {
  //       result[dateString].selectedColor = Colors.greenColor; // Customize if there's data for that date
  //     }
  //   }

  //   return result;
  // }
  function convert_data(data, holidays) {
    const result = {};
    const { firstDate, lastDate } = getFirstAndLastDateOfMonth(
      month.getFullYear(),
      month.getMonth() + 1
    );
    const startOfMonth = new Date(firstDate);
    const currentDate = new Date(); // Use current date to avoid marking future dates

    // Helper function to check if a date is a holiday
    const isHoliday = (dateString) => {
      return holidays.some(
        (holiday) =>
          holiday.start_date?.split("T")[0] <= dateString &&
          holiday.end_date?.split("T")[0] >= dateString &&
          !holiday.school_activity // Exclude holidays with school_activit ploy = true
      );
    };

    for (
      let date = new Date(startOfMonth);
      date <= new Date(lastDate);
      date.setDate(date.getDate() + 1)
    ) {
      const dateString = date?.toISOString()?.split("T")[0];
      const isSunday = date.getDay() === 0;

      // Default for future dates: unmarked
      result[dateString] = {
        selectedColor: null, // No color for future dates
        selected: false, // Future dates are unmarked
      };

      // Mark past or current dates as absent unless it's Sunday or a holiday
      if (date <= currentDate) {
        result[dateString].selectedColor = "#FF8080"; // Mark as absent
        result[dateString].selected = true;
      }

      // Always mark Sundays (even in future)
      if (isSunday) {
        result[dateString].selectedColor = Colors.orangeColor2;
        result[dateString].selected = true;
      }

      // If the date is a holiday and school_activity is false, mark it as a holiday
      const holidayEntry = holidays.find(
        (holiday) =>
          holiday.start_date?.split("T")?.[0] === dateString &&
          !holiday.school_activity // Ensure that school_activity is false
      );

      if (holidayEntry || isHoliday(dateString)) {
        result[dateString].selectedColor = "#7DD6FE"; // Customize holiday color
        result[dateString].holidayTitle = holidayEntry
          ? holidayEntry.title
          : null;
        result[dateString].selected = true;
      }

      // If there's an entry for this date in the data (presence data), override the color
      const dataEntry = data.find((item) => item.present_date === dateString);
      if (dataEntry) {
        result[dateString].selectedColor = Colors.greenColor; // Customize if there's data for that date
      }
    }

    return result;
  }

  function getDateCountExcludingWeekdays(startDate, endDate, excludedWeekdays) {
    const currentDate = new Date(startDate);
    const targetDate = new Date();
    let dateCount = 0;
    while (currentDate <= targetDate) {
      if (
        currentDate.getDay() !== 0 && // Sunday is 0
        !excludedWeekdays.includes(currentDate.getDay())
      ) {
        dateCount++;
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return dateCount;
  }
  const { firstDate, lastDate } = getFirstAndLastDateOfMonth(
    new Date().getFullYear(),
    new Date().getMonth() + 1
  );
  const get_month_end = lastDate.slice(lastDate?.length - 2, lastDate?.length);
  const monthly_percentage =
    (monthly_present / (get_month_end - filter_data(activity)?.length)) * 100;
  const yearly_percentage =
    (yearly_present / (total_days - totalholidays?.length)) * 100;

  const currentDate = new Date();
  const count = totalholidays?.reduce((count, item) => {
    const endDate = new Date(item.end_date);
    if (endDate < currentDate) {
      return count + 1;
    }
    return count;
  }, 0);
  function countDaysExcludingDays(startDate) {
    const endDate = new Date();
    const excludedDays = [0]; // Excluding Sundays (0)
    const excludedDates = [
      ...(totalcurreattendance?.map((e) => e.present_date) || []),
      ...(totalholidays?.map((e) => formatDate(new Date(e.end_date))) || []),
    ];
    const oneDay = 24 * 60 * 60 * 1000; // One day in milliseconds
    let count = 0;
    let currentDate = new Date(startDate);
    while (currentDate <= endDate) {
      const dayOfWeek = currentDate.getDay(); // 0 for Sunday, 1 for Monday, and so on
      const dateString = currentDate.toISOString().split("T")[0];
      if (
        excludedDays.includes(dayOfWeek) || // Check if it's an excluded day of the week
        excludedDates.includes(dateString) // Check if it's an excluded date
      ) {
        currentDate = new Date(currentDate.getTime() + oneDay);
      } else {
        count++;
        currentDate = new Date(currentDate.getTime() + oneDay);
      }
    }
    return count;
  }

  const isSunday = (dateString) => {
    const date = new Date(dateString);
    return date.getDay() === 0; // 0 is Sunday
  };

  // Function to get dates with selectedColor = "#FFAE42" and not Sundays
  const getDatesWithColorExcludingSundays = (data, color) => {
    return Object.keys(data).filter(
      (date) => data[date].selectedColor === color && !isSunday(date)
    );
  };

  // Get all dates with #FFAE42 that are not Sundays
  const datesWithColorExcludingSundays = getDatesWithColorExcludingSundays(
    attendence_data,
    Colors.orangeColor2
  );
    console.log("total_days",total_days);
    console.log("totalholidays",totalholidays);


  return (
    <>
      <View
        style={[
          {
            backgroundColor: Colors.whiteText,
            flex: 1,
            marginTop: "0%",
          },
        ]}
      >
        <CalendarHeader
          onPressBack={() => {
            onPressBack();
          }}
          onPressAttendance={() => onPressAttendance()}
          onPressHoliday={() => onPressHoliday()}
          is_attendance={is_attendance}
          is_holiday={is_holiday}
        />

        <ScrollView
          contentContainerStyle={{ flex: 2 }}
          showsVerticalScrollIndicator={false}
        >
          <View
            style={[
              myStyle.myshadow,
              {
                borderRadius: 27,
                backgroundColor: "white",
                elevation: 5,
                zIndex: 5,
                marginHorizontal: 20,
                marginTop: is_holiday ? 0 : 15,
                marginBottom: 2,
              },
            ]}
          >
            {!is_holiday && (
              <Calendar
                firstDay={1}
                renderArrow={renderCustomArrow}
                style={[{ backgroundColor: "white", borderRadius: 27 }]}
                onMonthChange={(month) => {
                  setMont(new Date(month.dateString));
                }}
                markedDates={attendence_data}
              />
            )}

            {!is_holiday && (
              <View
                style={[
                  myStyle.myshadow,
                  {
                    flexDirection: "row",
                    alignItems: "center",
                    marginLeft: 30,
                    marginTop: 15,
                  },
                ]}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-around",
                    alignItems: "center",
                    marginRight: 20,
                    paddingBottom: 20,
                  }}
                >
                  <View
                    style={{
                      height: 12,
                      width: 12,
                      borderRadius: 3,
                      backgroundColor: Colors.greenColor,
                      marginRight: 5,
                    }}
                  />
                  <Text
                    style={[
                      myStyle.textNormal,
                      { fontSize: 12, color: Colors.grayColor },
                    ]}
                  >
                    {"Present"}
                  </Text>
                </View>
                 <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-around",
                    alignItems: "center",
                    marginRight: 20,
                    paddingBottom: 20,
                  }}
                >
                  <View
                    style={{
                      height: 12,
                      width: 12,
                      borderRadius: 3,
                      backgroundColor: "#FF8080",
                      marginRight: 5,
                    }}
                  />
                  <Text
                    style={[
                      myStyle.textNormal,
                      { fontSize: 12, color: Colors.grayColor },
                    ]}
                  >
                    {"Absent"}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-around",
                    alignItems: "center",
                    marginRight: 20,
                    paddingBottom: 20,
                  }}
                >
                  <View
                    style={{
                      height: 12,
                      width: 12,
                      borderRadius: 3,
                      backgroundColor: '#7DD6FE',
                      marginRight: 5,
                    }}
                  />
                  <Text
                    style={[
                      myStyle.textNormal,
                      { fontSize: 12, color: Colors.grayColor },
                    ]}
                  >
                    {"Holiday"}
                  </Text>
                </View>
               
              </View>
            )}
          </View>

          {/**********************Attendance Circle Progress *****************************/}
          {is_attendance ? (
            <View>
              <Text
                style={[
                  myStyle.textBold,
                  { marginHorizontal: 20, marginTop: 20, fontSize: 14 },
                ]}
              >
                {"Attendance History"}{" "}
              </Text>
              <View>
                <View
                  style={[
                    myStyle.myshadow,
                    {
                      flexDirection: "row",
                      borderTopLeftRadius: 20,
                      borderTopRightRadius: 20,
                      justifyContent: "space-around",
                      alignItems: "center",
                      backgroundColor: Colors.whiteText,
                      // elevation: 3,
                      borderLeftWidth: 1,
                      borderTopWidth: 1,
                      borderRightWidth: 1,
                      borderBottomWidth: 0.5,
                      borderColor: Colors.lightGray,
                      marginHorizontal: 20,
                      paddingTop: 20,
                      paddingBottom: 12,
                      marginTop: 15,
                      paddingHorizontal: 20,
                    },
                  ]}
                >
                  <View>
                    {/* <ProgressCircle
                      percent={parseInt(monthly_percentage)}
                      radius={30}
                      borderWidth={4}
                      color={Colors.blue}
                      shadowColor={Colors.lightGray}
                      bgColor="#fff"
                    >
                      <Text style={myStyle.textBold}>
                        {isNaN(parseInt(monthly_percentage))
                          ? "0%"
                          : parseInt(monthly_percentage) + "%"} 
                        {Math.round(monthly_percentage) == 0 ||
                        isNaN(monthly_percentage)
                          ? "0%"
                          : Math.round(monthly_percentage) + "%"}
                      </Text>
                    </ProgressCircle> */}


                    <ProgressCircle
                      percent={isNaN(Number(monthly_percentage)) ? 0 : Math.round(Number(monthly_percentage))}
                      radius={30}
                      borderWidth={4}
                      color={Colors.blue}
                      shadowColor={Colors.lightGray}
                      bgColor="#fff"
                    >
                      <Text style={myStyle?.textBold}>
                        {isNaN(Number(monthly_percentage)) || Math.round(Number(monthly_percentage)) === 0
                          ? '0%'
                          : Math.round(Number(monthly_percentage)) + '%'}
                      </Text>
                    </ProgressCircle>

                    <Text
                      style={[
                        myStyle.textNormal,
                        {
                          fontSize: 14,
                          color: Colors.grayColor,
                          marginTop: 10,
                          textAlign: "center",
                        },
                      ]}
                    >
                      {" "}
                      {"Monthly"}{" "}
                    </Text>
                  </View>

                  <View
                    style={{
                      height: 40,
                      width: 1.6,
                      backgroundColor: Colors.lightGray,
                      justifyContent: "center",
                    }}
                  />
                  <View>
                    {/* <ProgressCircle
                      percent={parseInt(yearly_percentage)}
                      radius={30}
                      borderWidth={4}
                      color={Colors.blue}
                      shadowColor={Colors.lightGray}
                      bgColor="#fff"
                    >
                      <Text style={myStyle.textBold}>
                       
                       
                       
                        {isNaN(parseInt(yearly_percentage))
                          ? "0%"
                          : parseFloat(yearly_percentage).toFixed(1) + "%"} 



                        {Math.round(yearly_percentage) == 0
                          ? "0%"
                          : Math.round(yearly_percentage) + "%"}
                      </Text>
                    </ProgressCircle> */}


                    <ProgressCircle
                      percent={
                        isNaN(Number(yearly_percentage)) ? 0 : Math.round(Number(yearly_percentage))
                      }
                      radius={30}
                      borderWidth={4}
                      color={Colors.blue}
                      shadowColor={Colors.lightGray}
                      bgColor="#fff"
                    >
                      <Text style={myStyle?.textBold}>
                        {isNaN(Number(yearly_percentage)) || Math.round(Number(yearly_percentage)) === 0
                          ? "0%"
                          : Math.round(Number(yearly_percentage)) + "%"}
                      </Text>
                    </ProgressCircle>

                    <Text
                      style={[
                        myStyle.textNormal,
                        {
                          fontSize: 14,
                          color: Colors.grayColor,
                          marginTop: 10,
                          textAlign: "center",
                        },
                      ]}
                    >
                      {"Yearly"}
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    myStyle.myshadow,
                    {
                      flexDirection: "row",
                      borderBottomRightRadius: 20,
                      borderBottomLeftRadius: 20,
                      justifyContent: "space-around",
                      alignItems: "center",
                      backgroundColor: Colors.whiteText,
                      elevation: 2,
                      marginHorizontal: 20,
                      paddingVertical: 15,
                      marginBottom: 30,
                    },
                  ]}
                >
                  <View style={{ alignItems: "center", marginBottom: 5 }}>
                    <Text
                      style={[
                        myStyle.textNormal,
                        { fontSize: 14, color: Colors.grayColor },
                      ]}
                    >
                      {"Attendance"}
                    </Text>
                    <Text
                      style={[
                        myStyle.textBold,
                        { color: Colors.textColor, fontSize: 15, marginTop: 4 },
                      ]}
                    >
                      {yearly_present == 0 ? "0" : yearly_present}
                      {"/"}
                      {parseInt(total_days - totalholidays?.length)}
                    </Text>
                  </View>

                  <View style={{ alignItems: "center", marginBottom: 5 }}>
                    <Text
                      style={[
                        myStyle.textNormal,
                        { fontSize: 14, color: Colors.grayColor },
                      ]}
                    >
                      {"Holidays"}
                    </Text>
                    <Text
                      style={[
                        myStyle.textBold,
                        { color: Colors.textColor, fontSize: 15, marginTop: 4 },
                      ]}
                    >
                      {datesWithColorExcludingSundays?.length == 0
                        ? "-"
                        : datesWithColorExcludingSundays?.length +
                        "/" +
                        totalholidays?.filter?.(
                          (item) => !item?.school_activity
                        )?.length}
                      {/* {"/"}
                      {totalholidays?.length == 0 ? '-':totalholidays?.length} */}
                    </Text>
                  </View>
                  <View style={{ alignItems: "center", marginBottom: 5 }}>
                    <Text
                      style={[
                        myStyle.textNormal,
                        { fontSize: 14, color: Colors.grayColor },
                      ]}
                    >
                      {"Absent"}
                    </Text>
                    <Text
                      style={[
                        myStyle.textBold,
                        { color: Colors.textColor, fontSize: 15, marginTop: 4 },
                      ]}
                    >
                      {parseInt(total_days - totalholidays?.length) -
                        parseInt(yearly_present)}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          ) : null}
          {/* **********************Holidays********************* */}

          {is_holiday ? (
            <>
              <Scroller onSelectionChange={handleScrollerSelection} />
              <CustomTimeline data={filter_data(activity)} />
            </>
          ) : null}
        </ScrollView>
      </View>
      {loader && <Loader />}
    </>
  );
};
const Scroller = ({ onSelectionChange }) => {
  const [data, setdata] = React.useState(
    new Array(12).fill(1).map((x, i) => x * (i + 1))
  );
  const [selected, setSelected] = React.useState(new Date().getMonth());
  function handleChange(index) {
    setSelected(index);
    onSelectionChange(index);
  }
  const smoothPickerRef = React.useRef(null);
  function getMonthName(monthNumber) {
    const date = new Date();
    date.setMonth(monthNumber - 1);
    return date.toLocaleString("en-US", { month: "short" }).toLocaleUpperCase();
  }
  const Item = React.memo(
    ({ selected, vertical, fontSize, name, isLastIndex, index, onPress }) => {
      const opacity = selected ? 1 : 0.5;
      const color = selected ? "#333333" : "#828282";
      return (
        <>
          <TouchableOpacity
            onPress={onPress}
            style={{
              justifyContent: "flex-end",
              height: 40,
              // backgroundColor:Colors.blue,
              borderBottomWidth: 2,
              borderColor: selected ? Colors.blue : "transparent",
              marginHorizontal: 15,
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
              {getMonthName(index + 1)}
            </Text>
          </TouchableOpacity>
        </>
      );
    }
  );
  const ItemToRender = ({ item, index }, indexSelected, vertical) => {
    const selected = index === indexSelected;

    return (
      <Item
        selected={selected}
        index={index}
        onPress={() => {
          setSelected(index);
          onSelectionChange(index);
        }}
      />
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
          onScrollToIndexFailed={() => { }}
          keyExtractor={(_, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          data={data}
          scrollAnimation
          onSelected={({ item, index }) => {
            handleChange(index);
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

const CustomTimeline = ({ data }) => {
  return (
    <FlatList
      data={data}
      renderItem={({ item, index }) => {
        return (
          <>
            <View style={[styles.timelineItem, myStyle.myshadow2]}>
              <View style={styles.circleContainer}>
                <View style={styles.circle}>
                  <View
                    style={{
                      position: "absolute",
                      zIndex: 400,
                      height: 18,
                      width: 18,
                      borderRadius: 18,
                      backgroundColor: item?.school_activity
                        ? Colors.orangeColor2
                        : Colors.greenColor,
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
                <View style={{ flexDirection: "row" }}>
                  <Text style={styles.title}>{item.title}</Text>
                  {/* <View style={{flexDirection:"row",justifyContent:"center",alignItems:"center"}}> */}
                  {item?.school_activity && (
                    <Image
                      source={require("../../assets/activity_2.png")}
                      style={{ height: 14, width: 14, marginLeft: 5 }}
                      resizeMode="contain"
                    />
                  )}
                  {/* </View> */}
                </View>
                <Text style={styles.date}>
                  {format_Date(new Date(item.start_date))}
                  {item.end_date
                    ? ` ~ ${format_Date(new Date(item.end_date))}`
                    : ""}
                </Text>
              </View>
            </View>
          </>
        );
      }}
    />
  );
};
const { width, height } = Dimensions.get("window");

const mapStateToProps = (state) => {
  const Jaswant = state.indexReducerJaswant;
  const common = state.indexReducer;
  let akshita = state.indexReducerAkshita;
  return {
    holiday_list: Jaswant.holiday_list,
    attendanceList: Jaswant.attendanceList,
    students_details: common.students_details,
    attendence_data: akshita.attendence_data,
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      // setHolidayList: (list) => setHolidayList(list),
      // setAtendanceList: (list) => setAtendanceList(list),
      // hitGetAttendanceApi: (params) => hitGetAttendanceApi(params)
      setattendancelist: (data) => setattendancelist(data),
    },
    dispatch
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
    borderColor: "#cbd5e1",
    borderWidth: Platform.OS == "ios" ? 2 : 1,
    padding: 9,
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

export default MyCalanderMemo = connect(
  mapStateToProps,
  mapDispatchToProps
)(React.memo(MyCalander));
// const MyCalanderMemo = connect(
//   mapStateToProps,
//   mapDispatchToProps
// )(React.memo(MyCalander));

// export default MyCalanderMemo
