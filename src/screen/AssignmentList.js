import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  TouchableOpacity,
  Text,
  Image,
  TouchableHighlight,
  FlatList,
} from "react-native";
import Header from "../components/Header";
import { useNavigation } from "@react-navigation/native";
import Colors from "../common/Colors";
import { myStyle } from "../common/myStyle";
import Font from "../common/Font";
import SmoothPicker from "react-native-smooth-picker";
import { useSelector } from "react-redux";
import axios from "axios";
import { UpperCase, formatDate, getInitials } from "../common/CommonFunction";
import Constants, { Staff_image, debugLog } from "../common/Constants";
import { Loader } from "../components/Loader";
import { responsiveFontSize } from "../common/metriecs";
const AssignmentList = () => {
  const navigation = useNavigation();
  const [all, setall] = useState(true);
  const [data, setdata] = useState([]);
  const [subject, setsubject] = useState(false);
  const [loader, setloader] = useState(false);
  const [subj_name, setsubj_name] = useState("");
  const handle_segment = () => {
    if (all && data.length != 0) {
      setsubject(true);
      setsubj_name(data[0]?.m_subject_table.subject);
      setarchived(false);
      setall(false);
    } else {
      setsubj_name("");
      setsubject(false);
      setarchived(false);
      setall(true);
    }
  };
  const redux_data = useSelector((state) => state.indexReducer);
  const [archived, setarchived] = useState(false);

  const get_assignments = async () => {
    const bodyContent = {
      class_id:
        redux_data.students_details?.student_details[0]?.promotion_table
          ?.m_class?.id,
      reg_no: redux_data.students_details?.student_details[0]?.id,
      section_id:
        redux_data.students_details?.student_details[0]?.promotion_table
          ?.class_sections_table?.id,
      flag: archived,
      session_data: {
        db_name: redux_data.students_details?.db_name.split(".")[0],
        session: redux_data.students_details?.session_resp[0]?.session_year,
      },
    };
    setloader(true);
    let reqOptions = {
      url: Constants.API_NODE_URL + "get-st-assignments",
      method: "POST",
      data: bodyContent,
    };
    console.log(reqOptions);
    let response = await axios.request(reqOptions);

    setloader(false);
    setdata(response.data);
  };
  
  const renderItem = ({ item }) => {
    return (
      <>
        <AssignmentBox
          is_tag={all}
          subject_name={item?.m_subject_table?.subject}
          assigned_date={formatDate(new Date(item.assigned_date))}
          submited_date={formatDate(new Date(item.submission_date))}
          title={item.title}
          pic={Staff_image(
            redux_data.students_details?.db_name.split(".")[0],
            item.staff?.id,
            item.staff?.profile_pic
          )}
          teacher_name={item?.staff?.name}
          onPress={() => {
            // console.log(item);
            navigation.navigate("AssignmentDetail", {
              title: item.title,
              assigned_date: formatDate(new Date(item.assigned_date)),
              submited_date: formatDate(new Date(item.submission_date)),
              teacher_name: item?.staff?.name,
              teacher_pic: Staff_image(
                redux_data.students_details?.db_name.split(".")[0],
                item.staff?.id,
                item.staff?.profile_pic
              ),
              document: item.documents.split(","),
            });
          }}
        />
      </>
    );
  };
  useEffect(() => {
    get_assignments();
  }, [archived]);
  function filter_assignments(data) {
    if (subj_name != "")
      return data.filter((e) => e.m_subject_table.subject == subj_name);
    else return data;
  }

  const onArchived = () => {
    setarchived(true);
    setsubject(false);
    setall(false);
    get_assignments();
  };
  return (
    <>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: Colors.backgroundColor }}
      >
        <Header
          onPressBack={() => {
            navigation.goBack("");
          }}
          title={UpperCase("Assignments")}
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
            all={all}
            subject={subject}
            archived={archived}
            onArchived={onArchived}
            onPressAll={handle_segment}
            onPressSubject={handle_segment}
          />
        </View>

        {subject && (
          <View>
            <Scroller
              data={data}
              getcurrent_subject={(e) => {
                setsubj_name(e);
              }}
            />
          </View>
        )}

        <FlatList data={filter_assignments(data)} renderItem={renderItem} />
        {loader ? <Loader /> : null}
      </SafeAreaView>
    </>
  );
};
const CustomSegmentControl = ({
  all,
  subject,
  onPressAll,
  archived,
  onPressSubject,
  onArchived,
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
          onPress={onPressAll}
          style={{
            flex: 1,
            alignItems: "center",
            paddingVertical: 6,
            borderRadius: 5,
            justifyContent: "center",
            paddingHorizontal: 10,
            borderRadius: 12,
            backgroundColor: all ? Colors.blue : Colors.whiteText,
          }}
        >
          <Text
            style={[
              myStyle.textNormal,
              { color: all ? "white" : "black", fontSize: 13 },
            ]}
          >
            {"All"}{" "}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onPressSubject}
          style={{
            flex: 1,
            alignItems: "center",
            paddingVertical: 6,
            borderRadius: 5,
            justifyContent: "center",
            borderRadius: 12,
            backgroundColor: subject ? Colors.blue : Colors.whiteText,
            paddingHorizontal: 15,
          }}
        >
          <Text
            style={[
              myStyle.textNormal,
              { color: subject ? "white" : "black", fontSize: 13 },
            ]}
          >
            {"Subjects"}{" "}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onArchived}
          style={{
            flex: 1,
            alignItems: "center",
            paddingVertical: 6,
            borderRadius: 5,
            justifyContent: "center",
            borderRadius: 12,
            backgroundColor: archived ? Colors.blue : Colors.whiteText,
            paddingHorizontal: 15,
          }}
        >
          <Text
            style={[
              myStyle.textNormal,
              { color: archived ? "white" : "black", fontSize: 13 },
            ]}
          >
            {"Archived"}{" "}
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};
const AssignmentBox = ({
  is_tag,
  onPress,
  title,
  subject_name,
  submited_date,
  assigned_date,
  pic,
  teacher_name,
}) => {
      console.log('anssssssssssssssssssssssssssssss======>>>>>',pic);

  return (
    <>
      <TouchableHighlight
        underlayColor={"none"}
        onPress={onPress}
        style={[
          myStyle.myshadow,
          { marginHorizontal: 16, marginTop: 16, marginBottom: 2 },
        ]}
      >
        <View
          style={{
            width: "100%",
            backgroundColor: "#FFFFFF",
            borderWidth: 0.7,
            borderRadius: 20,
            borderColor: "#E9E9E9",
            elevation: 4,
            // marginVertical: 5,
          }}
        >
          <View style={{ flex: 1, paddingBottom: 12 }}>
            <View
              style={{ flexDirection: "row", marginTop: 12, marginBottom: 6 }}
            >
              <View style={{ marginLeft: 13, marginRight: 7 }}>
                <Text
                  style={{
                    color: "#28293D",
                    fontSize: 16,
                    fontWeight: "700",
                    fontFamily: Font.Roboto,
                  }}
                >
                  {title}
                </Text>
              </View>
              {/* <View style={{ marginHorizontal: 0 }}>
                {is_tag && (
                  <TouchableOpacity
                    style={{
                      backgroundColor: "#F2F3FF",
                      borderRadius: 7,
                      width: "auto",
                    }}
                  >
                    <Text
                      style={{
                        color: "#28293D",
                        fontSize: 12,
                        fontWeight: "400",
                        fontFamily: Font.Roboto,
                        paddingVertical: 3,
                        paddingHorizontal: 8,
                      }}
                    >
                      {subject_name}
                    </Text>
                  </TouchableOpacity>
                )}
              </View> */}
            </View>
            <View style={{ flexDirection: "row", marginHorizontal: 13 }}>
              <View style={{ flex: 1 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "flex-start",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      color: "#909090",
                      fontSize: 10,
                      fontWeight: "700",
                      fontFamily: Font.Roboto,
                    }}
                  >
                    {"Assigned on : "}
                    <Text
                      style={{
                        color: "#909090",
                        fontSize: 10,
                        fontWeight: "500",
                        fontFamily: Font.Roboto,
                      }}
                    >
                      {assigned_date}
                    </Text>
                  </Text>
                  <View style={{ flexDirection: "row", marginLeft: 5 }}>
                    {is_tag && (
                      <TouchableOpacity
                        style={{
                          backgroundColor: "#F2F3FF",
                          borderRadius: 7,
                          width: "auto",
                        }}
                      >
                        <Text
                          style={{
                            color: "#28293D",
                            fontSize: 12,
                            fontWeight: "400",
                            fontFamily: Font.Roboto,
                            paddingVertical: 3,
                            paddingHorizontal: 8,
                          }}
                        >
                          {subject_name}
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
                <Text
                  style={{
                    color: "#6BB893",
                    fontSize: 12,
                    fontWeight: "600",
                    fontFamily: Font.Roboto,
                    paddingVertical: 6,
                  }}
                >
                  {"to be submitted : "}
                  <Text
                    style={{
                      color: "#6BB893",
                      fontSize: 12,
                      fontWeight: "700",
                      fontFamily: Font.Roboto,
                    }}
                  >
                    {submited_date}
                  </Text>
                </Text>
              </View>
              <View style={{ justifyContent: "center", alignItems: "center" }}>
                <TouchableOpacity>
                  <Image
                    source={require("../../assets/next_button.png")}
                    resizeMode="contain"
                    style={{ height: 18, width: 18 }}
                  />
                </TouchableOpacity>
              </View>
            </View>
            <View
              style={{
                height: 1,
                backgroundColor: "#E9E9E9",
                marginVertical: 4,
              }}
            />
            <View style={{ flexDirection: "row", marginHorizontal: 13 }}>
              <View
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: 4,
                }}
              >
                {!pic?(
                <Image
                  source={{
                    uri: pic,
                  }}
                  style={{ borderRadius: 35, height: 35, width: 35,borderWidth:0.6,borderColor:'grey' }}
                  // resizeMode="stretch"
                />
                ):(
                  <View style={{borderRadius: 35, height: 35, width: 35,borderWidth:0.6,borderColor:'grey',justifyContent:'center',alignItems:'center'}}>
                       <Text 
                      //  style={{fontSize:responsiveFontSize(24),color:'#grey',fontWeight:'bold',textAlign:'center'}}
                       style={{
                fontSize: 16,
                color: 'grey',
                fontWeight: 'bold',
              }}
                       >{getInitials(teacher_name)}</Text>
                  </View>
                )}
              </View>
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  marginHorizontal: 8,
                  marginTop: 4,

                }}
              >
                <Text
                  style={{
                    color: "#909090",
                    fontSize: 10,
                    fontWeight: "500",
                    fontFamily: Font.Roboto,

                  }}
                >
                  {"Assigned by"}
                </Text>
                <Text
                  style={{
                    color: "#4F4F4F",
                    fontSize: 12,
                    fontWeight: "600",
                    fontFamily: Font.Roboto,
                  }}
                >
                  {teacher_name}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableHighlight>
    </>
  );
};
const Scroller = ({ data, getcurrent_subject }) => {
  const subject_list = new Set();
  data?.map((e) => {
    subject_list.add(e.m_subject_table.subject);
  });
  const [selected, setSelected] = React.useState(0);
  const smoothPickerRef = React.useRef(null);
  function handleChange(index, item) {
    setSelected(index);
    getcurrent_subject(item);
    if (smoothPickerRef.current) {
      smoothPickerRef.current.scrollToIndex({
        animated: true,
        index: index,
        viewPosition: 0.5, // Center the selected item
      });
    }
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
              height: 55,
              // backgroundColor:Colors.blue,
              borderBottomWidth: 3,
              marginHorizontal: 16,
              borderColor: selected ? Colors.blue : "transparent",
              // width: 110,
              paddingBottom: 5,
            }}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: "700",
                paddingBottom: 4,
                fontFamily: Font.Roboto,
                color: color,
              }}
            >
              {name}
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
        name={item}
        onPress={() => {
          setSelected(index);
          getcurrent_subject(item);
        }}
      />
    );
  };
  return (
    <>
      <View
        style={{
          height: 55,
          width: "100%",
          borderBottomWidth: 0.7,
          borderColor: "#f1f1f1",
        }}
      >
        <SmoothPicker
          initialScrollToIndex={selected}
          onScrollToIndexFailed={() => {}}
          keyExtractor={(_, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          data={Array.from(subject_list)}
          scrollAnimation
          onSelected={({ item, index }) => handleChange(index, item)}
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
export default AssignmentList;
