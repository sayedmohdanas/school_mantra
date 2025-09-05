import React, { Component } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { myStyle } from "../common/myStyle";
import { useSelector } from "react-redux";
import Colors from "../common/Colors";
const Header = (props) => {
  const redux_data = useSelector((state) => state.indexReducer);
  return (
    <View
      style={[
        myStyle.myshadow,
        {
          // height: 50,
          width: "100%",
          backgroundColor: Colors.backgroundColor,
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "row",
          paddingHorizontal: 15,
        },
        props.style,
      ]}
    >
      <TouchableOpacity
        onPress={props.onPressBack}
        style={{ position: "absolute", left: 0, padding: 15 }}
      >
        <Image
          source={require("../../assets/back.png")}
          style={{ height: 17, width: 17, resizeMode: "contain" }}
        />
      </TouchableOpacity>

      {props.title ? (
        <>
          <Text style={[myStyle.textBold, { fontSize: 14 }, props.titleStyle]}>
            {props.title}
          </Text>

          {props.filter && (
            <TouchableOpacity onPress={props.onPressFilter} style={{ marginLeft: 4 }}>
              <Image source={props.filter} style={{ height: 18, width: 19 }} />
            </TouchableOpacity>
          )}
        </>
      ) : null}

      {
        props.fun
          ?
          <TouchableOpacity style={{ position: "absolute", right: 14 }}
            onPress={props.onFunPress}
          >
            <View>
              <Image
                style={[{ height: 20, width: 20, resizeMode: 'contain' },]}
                source={require('../../assets/share.png')}
              />
            </View>
          </TouchableOpacity>
          :
          <View style={{ position: "absolute", right: 14 }}>
            <Text
              style={[
                myStyle.textBold,
                { color: "rgba(0,0,0,0.7)", fontSize: 11, marginLeft: 10 },
              ]}
            >
              {redux_data.students_details?.session_resp[0]?.session_year}
            </Text>
          </View>
      }
      {props.children}
    </View>
  );
};

export default Header;
