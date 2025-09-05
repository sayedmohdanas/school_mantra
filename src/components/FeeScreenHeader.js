import React, { Component } from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { myStyle } from "../common/myStyle";
import { getInitials, UpperCase } from "../common/CommonFunction";
import { useSelector } from "react-redux";
import Colors from "../common/Colors";

const FeeScreenHeader = (props) => {
  const redux_data = useSelector((state) => state.indexReducer);
  return (
    <View
      style={[
        myStyle.myshadow,
        {
          borderBottomRightRadius: 20,
          borderBottomLeftRadius: 20,
          backgroundColor: "white",
          elevation: 3,
          paddingBottom: 20,
        },
      ]}
    >
      <View style={[styles.header]}>
        <TouchableOpacity onPress={props.onBack} style={{ padding: 5, }}>
          <Image
            source={require("../../assets/back.png")}
            style={{ height: 18, width: 18, resizeMode: "contain" }}
          />
        </TouchableOpacity>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={[myStyle.textBold, { fontSize: 14 }]}>
            {UpperCase("School-Fee")}{" "}
          </Text>
        </View>
        <View style={{ position: "absolute", right: 10 }}>
          <Text
            style={[
              myStyle.textBold,
              { color: "rgba(0,0,0,0.7)", fontSize: 11, marginLeft: 10 },
            ]}
          >
            {redux_data.students_details?.session_resp[0]?.session_year}
          </Text>
        </View>
        <TouchableOpacity onPress={props.onFeeStructure} style={{}}>
          {/* <Image                    source={require('../../assets/invoice.png')}
                        style={{ height: 20, width: 20, resizeMode: 'contain' }}
                    /> */}
        </TouchableOpacity>
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 20,
          marginTop: 10,
        }}
      >
        {props?.student_profile ? (
          <Image
            source={props.student_profile ? props.student_profile : require('../../assets/no_profile_profile.webp')}
            // source={props.student_profile}
            style={{
              height: 70,
              width: 70,
              marginHorizontal: 10,
              borderRadius: 10,
              borderWidth: 0.5,       // Always show the border
              borderColor: 'grey',
            }}
          />
        ) : (
          <View style={{
            height: 70,
            width: 70,
            marginHorizontal: 10,
            borderRadius: 10,
            borderWidth: 0.5,       // Always show the border
            borderColor: 'grey', justifyContent: 'center', alignItems: 'center'
          }}>
            <Text style={{ fontSize: 36, color: '#grey', fontWeight: 'bold', textAlign: 'center' }}>{getInitials(props.student_name)}</Text>
          </View>
        )}
        <View style={{ marginLeft: 7 }}>
          <Text style={[myStyle.textBold, { fontSize: 15, color: "#28293D" }]}>
            {props.student_name}{" "}
          </Text>
          <Text
            style={[
              myStyle.textNormal,
              { fontSize: 12, marginTop: 3, color: "#909090" },
            ]}
          >
            {props.school_name}{" "}
          </Text>
          <Text
            style={[
              myStyle.textNormal,
              { fontSize: 12, marginTop: 3, color: "#28293D" },
            ]}
          >
            {props.school_address}{" "}
          </Text>
        </View>
      </View>
    </View>
  );
};

const { width, height } = Dimensions.get("window");
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColor,
  },
  header: {
    height: 40,
    paddingHorizontal: 20,
    backgroundColor: Colors.backgroundColor,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
  },
});

export default FeeScreenHeader;
