import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableHighlight,
  StyleSheet,
  Dimensions,
  Share,
  ToastAndroid,
} from "react-native";
import Header from "../components/Header";
import Colors from "../common/Colors";
import { useNavigation } from "@react-navigation/native";
import Font from "../common/Font";
import Pdf from "react-native-pdf";
import ReactNativeBlobUtil from "react-native-blob-util";
import Constants, { debugLog } from "../common/Constants";
import { myStyle } from "../common/myStyle";
import { useSelector } from "react-redux";
import { getInitials } from "../common/CommonFunction";
const AssignmentDetailScreen = ({ route }) => {
  const {
    title,
    assigned_date,
    submited_date,
    teacher_name,
    teacher_pic,
    document,
  } = route.params;
  const navigation = useNavigation();
  const [next, setnext] = useState(0);
  const redux_data = useSelector((state) => state.indexReducer);
  const source = {
    uri:
      Constants.API_NODE_URL +
      "files/Schools/" +
      redux_data.students_details?.db_name.split(".")[0] +
      "/Assignment_docs/" +
      document[next],
    cache: true,
  };
  const handle_more_pdf = () => {
    if (document.length == next + 1) {
      return;
    } else {
      setnext(next + 1);
    }
  };
  const handle_prev_pdf = () => {
    if (document.length == 0) {
      setnext(0);
      return;
    }
    if (next > 0) {
      setnext(next - 1);
    }
  };
  const downloadFile = () => {
    const sources = source?.uri;
    let dirs = ReactNativeBlobUtil.fs.dirs;
    ReactNativeBlobUtil.config({
      fileCache: true,
      appendExt: "pdf",
      path: `${dirs.DocumentDir}`,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        title: "School-App",
        description: "File downloaded by download manager.",
        mime: "application/pdf",
      },
    })
      .fetch("GET", sources)
      .then((res) => {
        if (res.data) {
          ToastAndroid.show("Pdf Downloaded", ToastAndroid.SHORT);      
        }
      })
      .catch((err) => console.log("BLOB ERROR -> ", err));
  };
  const onShare = async () => {
    try {
      const result = await Share.share({
        message: title,
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      Alert.alert(error.message);
    }
  };
console.log(source);
  return (
    <>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
        <Header
          onPressBack={() => {
            navigation.goBack("");
          }}
          title="Assignments"
          style={{
            elevation: 4,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
            backgroundColor: Colors.whiteText,
            paddingVertical: 20,
            paddingHorizontal: 15,
          }}
        />
        <View style={{ height: 100, marginTop: 14, marginHorizontal: 16 }}>
          <View>
            <Text
              style={{
                color: "#28293D",
                fontSize: 18,
                fontWeight: "700",
                fontFamily: Font.Roboto,
              }}
            >
              {title}
            </Text>
            <View style={{ flexDirection: "row" }}>
              <View style={{ flex: 1, justifyContent: "center" }}>
                <Text
                  style={{
                    color: "#909090",
                    fontSize: 10,
                    fontWeight: "700",
                    fontFamily: Font.Roboto,
                  }}
                >
                  {"Assigned on : "}
                  {assigned_date}
                </Text>
              </View>
              <View style={{ justifyContent: "center" }}>
                <Text
                  style={{
                    color: "#6BB893",
                    fontSize: 12,
                    fontWeight: "600",
                    fontFamily: Font.Roboto,
                    paddingVertical: 6,
                  }}
                >
                  {"to be submitted :"}
                  <Text
                    style={{
                      color: "#6BB893",
                      fontSize: 12,
                      fontWeight: "700",
                      fontFamily: Font.Roboto,
                    }}
                  >
                    {" "}
                    {submited_date}
                  </Text>
                </Text>
              </View>
            </View>
          </View>
          <View style={{ flex: 1 }}>
            <View
              style={{
                height: 1,
                backgroundColor: "#E9E9E9",
                marginVertical: 1,
              }}
            />
            <View style={{ flexDirection: "row", marginHorizontal: 1 }}>
              <View
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: 4,
                }}
              >
                {!teacher_pic?(
                <Image
                  source={{
                    uri: teacher_pic,
                  }}
                  style={{ borderRadius: 20, height: 35, width: 35,borderWidth:0.6,borderColor:'grey' }}
                />
                ):(

                  <View style={{borderRadius: 35, height: 35, width: 35,borderWidth:0.6,borderColor:'grey',justifyContent:'center',alignItems:'center'}}>
                                        <Text style={{fontSize:24,color:'#grey',fontWeight:'bold',textAlign:'center'}}>{getInitials(teacher_name)}</Text>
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
        <View
          style={{
            // height: 30,
            flexDirection: "row",
            justifyContent: "flex-end",
            alignItems: "center",
            marginBottom: 10,
            marginRight: 10,
          }}
        >
          <TouchableHighlight
            underlayColor={"none"}
            onPress={onShare}
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "flex-start",
            }}
          >
            <Image
              source={require("../../assets/share3.png")}
              style={{
                height: 18,
                width: 18,
                marginHorizontal: 10,
                marginVertical: 5,
                tintColor: Colors.textColor,
              }}
              resizeMode="contain"
            />
          </TouchableHighlight>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Image
              source={require("../../assets/back.png")}
              style={{
                height: 16,
                width: 16,
                tintColor:
                  document.length == 1 || next == 0
                    ? "gray"
                    : Colors.textDarkColor,
              }}
              resizeMode="contain"
            />
            <Text
              disabled={document.length == 1}
              style={[
                myStyle.textNormal,
                {
                  fontSize: 14,
                  paddingHorizontal: 10,
                  color:
                    document.length == 1 || next == 0
                      ? "gray"
                      : Colors.textDarkColor,
                },
              ]}
              onPress={handle_prev_pdf}
            >
              {"Prev"}
            </Text>
          </View>
          <Text
            style={{
              fontSize: 14,
              color: Colors.textColor,
              paddingHorizontal: 10,
              fontFamily: Font.SourceSansProLight,
              // textDecorationLine: "underline",
            }}
          >
            {next}
          </Text>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text
              disabled={document.length == 1}
              style={[
                myStyle.textNormal,
                {
                  fontSize: 14,
                  paddingHorizontal: 10,
                  color:
                    document.length == 1 || document.length - 1 == next
                      ? "gray"
                      : Colors.textDarkColor,
                },
              ]}
              onPress={handle_more_pdf}
            >
              {"Next"}
            </Text>
            <Image
              source={require("../../assets/next_button.png")}
              style={{
                height: 16,
                width: 16,
                tintColor:
                  document.length == 1 || document.length - 1 == next
                    ? "gray"
                    : Colors.textDarkColor,
              }}
              resizeMode="contain"
            />
          </View>
        </View>
        <View
          style={{
            marginHorizontal: 10,
            borderWidth: 0.7,
            flex: 1,
            borderColor: Colors.grayColor,
          }}
        >
          <Pdf
            trustAllCerts={false}
            source={source}
            onLoadComplete={(numberOfPages, filePath) => {
              // console.log(`Number of pages: ${numberOfPages}`);
            }}
            onPageChanged={(page, numberOfPages) => {
              // console.log(`Current page: ${page}`);
            }}
            onError={(error) => {
              console.log(error);
            }}
            onPressLink={(uri) => {
              console.log(`Link pressed: ${uri}`);
            }}
            style={styles.pdf}
          />
        </View>
        <SafeAreaView>
          <View
            style={{
              height: 50,
              width: "100%",
              position: "absolute",
              zIndex: 100,
              bottom: 10,
            }}
          >
            <TouchableHighlight
              underlayColor={"none"}
              onPress={downloadFile}
              style={{
                height: 50,
                backgroundColor: "#36AA33",
                marginHorizontal: 16,
                borderRadius: 5,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  flex: 1,
                }}
              >
                <Image
                  source={require("../../assets/pdfdown.png")}
                  resizeMode="contain"
                  style={{ height: 20, width: 20, marginRight: 5 }}
                />
                <Text
                  style={{
                    color: Colors.whiteText,
                    fontSize: 14,
                    fontWeight: "400",
                    fontFamily: Font.Roboto,
                  }}
                >
                  {"Download Now"}
                </Text>
              </View>
            </TouchableHighlight>
          </View>
        </SafeAreaView>
      </SafeAreaView>
    </>
  );
};
const styles = StyleSheet.create({
  pdf: {
    flex: 1,
    // width:Dimensions.get('window').width,
    height: Dimensions.get("window").height,
    backgroundColor: "white",
  },
});
export default AssignmentDetailScreen;
