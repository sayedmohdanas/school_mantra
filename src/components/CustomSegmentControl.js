import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Colors from "../common/Colors";
import Font from "../common/Font";
import { myStyle } from "../common/myStyle";

const CustomSegmentControl = ({ get_value }) => {
  const [selectedSegment, setSelectedSegment] = useState(1);

  const handleSegmentPress = (index) => {
    setSelectedSegment(index);
  };

  return (
    <View style={[styles.container]}>
      <TouchableOpacity
        style={[
          styles.segmentButton,
          selectedSegment === 1 && styles.selectedButton,
        ]}
        onPress={() => {
          handleSegmentPress(1);
          get_value(1);
        }}
      >
        <Text
          style={[
            myStyle.textNormal,
            selectedSegment === 1 && styles.selectedButtonText,
            { fontSize: 13 },
          ]}
        >
          {"Photos"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.segmentButton,
          selectedSegment === 2 && styles.selectedButton,
        ]}
        onPress={() => {
          handleSegmentPress(2);
          get_value(2);
        }}
      >
        <Text
          style={[
            myStyle.textNormal,
            selectedSegment === 2 && styles.selectedButtonText,
            { fontSize: 13 },
          ]}
        >
          {"Videos"}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[
          styles.segmentButton,
          selectedSegment === 3 && styles.selectedButton,
        ]}
        onPress={() => {
          handleSegmentPress(3);
          get_value(3);
        }}
      >
        <Text
          style={[
            myStyle.textNormal,
            selectedSegment === 3 && styles.selectedButtonText,
            { fontSize: 13 },
          ]}
        >
          {"My Fav"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: Colors.backgroundColor,
    borderRadius: 15,
    marginVertical: 10,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: Colors.lightGray,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 6,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
  },
  selectedButton: {
    backgroundColor: Colors.blue,
    borderWidth: 1,
    borderColor: Colors.blue,
  },
  segmentButtonText: {
    fontSize: 14,
    fontWeight: "500",
    fontFamily: Font.SourceSansProLight,
    color: Colors.textColor,
  },
  selectedButtonText: {
    color: "white", // Change the text color of the selected button
    textAlign: "center",
  },
});

export default CustomSegmentControl;
