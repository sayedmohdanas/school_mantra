import React, { useState } from "react";
import { errorToast, UpperCase } from "../common/CommonFunction";
import Header from "../components/Header";
import Colors from "../common/Colors";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, TextInput, TouchableHighlight, View } from "react-native";
import { useSelector } from "react-redux";
import { CustomeButtton } from "../components/CustomeButtton";
import { hitAddParentFeedBack } from "../redux_store/actions/indexActionApi";
import Constants from "../common/Constants";
import { launchImageLibrary } from 'react-native-image-picker';
import ImageCropPicker from 'react-native-image-crop-picker';
import { getPrefs } from "../common/Prefs";

const ParentFeedBack = () => {
  const navigation = useNavigation();
  const [desc, setdesc] = useState("");
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [profilePic, setProfilePic] = useState()

  const [base64src, setBase64Src] = useState('')
  const store_data = useSelector((state) => state?.indexReducer);
  const SubmitForm = async () => {
    if (!name || !email || !desc) {
      // errorToast("f", "Please fill all the fields");
      Alert.alert('Please fill all the fields')
      return;
    }
    const school_data = JSON.parse(await getPrefs("school_data"))

    const params = {
      session_data: {
        db_name: school_data?.db_name,
        session_year:
          store_data?.students_details?.session_resp[0]?.session_year,
      },
      name: name,
      img: base64src,
      feedback: desc,
    };
    console.log('parsm==>>', params);

    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };
    let response = await fetch(Constants.API_NODE_URL + "add-parent-feedBack", {
      method: "POST",
      body: JSON.stringify(params),
      headers: headersList,
    });
    let data = await response.json();
    if (data.status == 1) {
      setname("");
      setemail("");
      setdesc("");
      Alert.alert(data.msg)
    }
  };

  const setProfileImage = () => {
    // Open image picker
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.7,
        maxWidth: 1000,
        maxHeight: 1000,
        includeBase64: true,
      },
      (response) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          console.log('ImagePicker Error: ', response.errorMessage);
        } else {
          const image = response.assets[0];

          ImageCropPicker.openCropper({
            path: image.uri,
            width: 1000,
            height: 1000,
            includeBase64: true, // REQUIRED

          }).then((croppedImage) => {
            setProfilePic(croppedImage.path);
            setBase64Src(`data:${croppedImage.mime};base64,${croppedImage.data}`);
          });
        }
      }
    );
  };
  return (
    <>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: Colors.backgroundColor }}
      >
        {/* <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : undefined}
    keyboardVerticalOffset={Platform.OS === "ios" ? 20 : 0} // adjust if header overlaps
  > */}

        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Header
            onPressBack={() => {
              navigation.goBack("");
            }}
            title={UpperCase("Parent's FeedBack")}
            style={{
              elevation: 4,
              borderBottomLeftRadius: 20,
              borderBottomRightRadius: 20,
              backgroundColor: Colors.whiteText,
              paddingVertical: 20,
              paddingHorizontal: 15,
            }}
          />
          <View style={{ flex: 1, marginHorizontal: 16 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                marginVertical: 20,
              }}
            >
              <View
                style={{
                  flex: 1,
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  // backgroundColor:'red'
                }}


              >
                <TouchableHighlight style={{}}
                  underlayColor={'none'}

                  onPress={() => {
                    setProfileImage()
                  }}
                >

                  <Image
                    source={profilePic ? { uri: profilePic } : require("../../assets/dummyuser.png")}
                    style={{ height: 140, width: 140, borderRadius: 140 }}
                    resizeMode="contain"
                  />
                </TouchableHighlight>

              </View>
            </View>
            <View style={{ marginVertical: 10 }}>
              <TextInput
                value={name}
                onChangeText={(e) => setname(e)}
                placeholder="Name"
                placeholderTextColor={Colors.textColor}
                style={{
                  height: 50,
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E8E8E8",
                  borderWidth: 1,
                  borderRadius: 10,
                  color: Colors.textColor,
                  padding: 7,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 0.8 },
                  shadowOpacity: 0.6,
                  shadowRadius: 3,
                  marginTop: 10,
                }}
              // multiline
              />
            </View>
            <View style={{ marginBottom: 10 }}>
              <TextInput
                value={email}
                onChangeText={(e) => setemail(e)}
                placeholder="Email"
                placeholderTextColor={Colors.textColor}
                style={{
                  height: 50,
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E8E8E8",
                  borderWidth: 1,
                  borderRadius: 10,
                  color: Colors.textColor,
                  padding: 7,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 0.8 },
                  shadowOpacity: 0.6,
                  shadowRadius: 3,
                  marginTop: 10,
                }}
              />
            </View>

            <TextInput
              value={desc}
              onChangeText={(e) => setdesc(e)}
              placeholder="Write your Feedback"
              placeholderTextColor={Colors.textColor}
              style={{
                height: 140,
                backgroundColor: "#FFFFFF",
                borderColor: "#E8E8E8",
                borderWidth: 1,
                borderRadius: 10,
                textAlignVertical: "top",
                color: Colors.textColor,
                padding: 7,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 0.8 },
                shadowOpacity: 0.6,
                shadowRadius: 3,
                marginTop: 10,
              }}
              multiline
            />
            <View style={{ marginVertical: 20 }}>
              <CustomeButtton onPress={SubmitForm} title={"Submit"} />
            </View>
          </View>
        </ScrollView>
        {/* </KeyboardAvoidingView> */}
      </SafeAreaView>
    </>
  );
};
export default ParentFeedBack;
