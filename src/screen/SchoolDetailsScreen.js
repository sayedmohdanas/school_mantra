import React, { Component } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  Linking,
} from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../common/Colors";
import { phoneCall, sendEmail } from "../common/common";
import Constants, { Staff_image, debugLog } from "../common/Constants";
import { myStyle } from "../common/myStyle";
import {
  setSchoolDetailList,
  setUpcomingEventList,
} from "../redux_store/actions/indexActionAkshita";
import { hitSchoolInfoApi } from "../redux_store/actions/indexActionApi";
import SchoolDetailsMap from "./SchoolDetailsMap";
import RenderHtml from "react-native-render-html";
import { Loader } from "../components/Loader";
import Header from "../components/Header";
import { UpperCase } from "../common/CommonFunction";
const { width, height } = Dimensions.get("window");

const ASPECT_RATIO = width / height;
const LATITUDE = 0;
const LONGITUDE = 0;
const LATITUDE_DELTA = 0.0922;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

class SchoolDetailsScreen extends Component {


  preprocessHtml(html) {
    // Check if html is valid before processing
    return html
      ?.replace(/<br\s*\/?>/g, '\n') // Replace <br> tags with newline
      .replace(/<p>\s*<\/p>/g, '') // Remove empty <p> tags
      .replace(/<\/p>\s*<p>/g, '\n') // Replace </p><p> with a newline
      .replace(/\n\s*\n+/g, '\n') // Remove extra newlines
      .trim(); // Trim extra whitespace
  }


  constructor(props) {
    super(props);
    this.state = {
      height: 0,
      apsoluteHeight: 0,
      width: 0,
      is_going: true,
      mayBe: false,
      notGoing: false,

      coordinates: null,
      currentPosition: 0,
      isPopup: false,
      loader: false,
    };

    this.mapView = null;
  }


  async get_school_data() {
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };

    this.setState({ loader: true });

    let bodyContent = JSON.stringify({
      session_data: {
        db_name: this.props.students_details?.db_name.split(".")[0],
        session: this.props.students_details?.session_resp[0]?.session_year,
      },
    });

    console.log('body content==>', bodyContent)

    let response = await fetch(
      Constants.API_NODE_URL + "get-st-school-details",
      {
        method: "POST",
        body: bodyContent,
        headers: headersList,
      }
    ).finally(() => {
      this.setState({ loader: false });
    });
    let data = await response.json();
    this.props.setSchoolDetailList(data);
  }
  componentDidMount() {
    this.get_school_data();
  }

  onPressBack = () => {
    this.props.navigation.goBack();
  };

  onLayout = (e) => {
    this.setState({
      height: e.nativeEvent.layout.height,
      width: e.nativeEvent.layout.width,
    });
  };

  onLayoutApsolute = (e) => {
    this.setState({ apsoluteHeight: e.nativeEvent.layout.height });
  };



  onCallTeacher = () => {
    phoneCall(this.props.schoolDetailsList?.school_details[0]?.phone);
  };

  onEmailPress = () => {
    let email = [this.props.schoolDetailsList?.school_details[0]?.email];
    let subject = "Send Email for testing";
    let body = "Hi there!!!";
    sendEmail(email, subject, body);
  };

  renderItem = (dataItem) => {
    const url =
      Constants.API_NODE_URL +
      "files/Schools/" +
      this.props.students_details?.db_name?.split(".")[0] +
      "/" +
      dataItem.item.profile;

    return (
      <View
        style={[
          myStyle.myshadow,
          {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            height: 180,
            paddingHorizontal: 1,
            marginTop: 10,
            flex: 1,

            marginVertical: 10,
          },
        ]}
      >
        {/* <View
          style={{
            // height: width / 2.4,
            paddingHorizontal: 12,
            // flex:1,
            justifyContent: "center",
            alignItems: "center",
            elevation: 4,
            backgroundColor: Colors.backgroundColor,
            backgroundColor: 'pink',
            borderRadius: 15,
            height: 155,
            marginHorizontal: 10,
          }}
        >
          <Image
            source={{ uri: url }}
            style={{ height: 55, width: 55, borderRadius: 10,
            borderWidth: 0.5,   
             borderColor: 'grey',
             }}
          />
          <Text
            style={[
              myStyle.textBold,
              { fontSize: 16, marginTop: 8, padding: 4,textAlign:'center' },
            ]}
          >
            {dataItem.item.name?.length > 10
              ? dataItem.item.name?.slice(0, 10) + "..."
              : dataItem.item.name}{" "}
          </Text>
          <View style={{backgroundColor:'green',alignItems:'center'}}>
          <Text
            style={[
              myStyle.textBold,
              { fontSize: 14, marginTop: 5, color: Colors.grayColor },
            ]}
          >
            {dataItem?.item?.m_designation?.designation}{" "}
          </Text>
          </View>
        </View> */}
        <View
  style={{
    paddingHorizontal: 12,
    backgroundColor: Colors.backgroundColor,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    borderRadius: 15,
    height: 155,
    marginHorizontal: 10,
  }}
>
  <Image
    source={{ uri: url }}
    style={{
      height: 55,
      width: 55,
      borderRadius: 10,
      borderWidth: 0.5,
      borderColor: 'grey',
    }}
  />

  <Text
    style={[
      myStyle.textBold,
      {
        fontSize: 16,
        marginTop: 8,
        padding: 4,
        textAlign: 'center',
      },
    ]}
  >
    {dataItem.item.name?.length > 10
      ? dataItem.item.name?.slice(0, 10) + "..."
      : dataItem.item.name}
  </Text>

  {/* Centered green box with designation text */}
  <View
    style={{
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 5,
      paddingVertical: 2,
      borderRadius: 6, 
      marginTop: 5,
    }}
  >
    <Text
      style={[
        myStyle.textBold,
        {
          fontSize: 14,
          color: Colors.grayColor,
          textAlign: 'center',
        },
      ]}
    >
      {dataItem?.item?.m_designation?.designation}
    </Text>
  </View>
</View>

      </View>
    );
  };

  // openGoogleMaps = () => {
  //   // Replace with your destination coordinates (latitude and longitude)
  //   const destinationLatitude = 37.7749; // Example destination latitude
  //   const destinationLongitude = -122.4194; // Example destination longitude
  //   // Use the coordinates to create a Google Maps URL
  //   const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destinationLatitude},${destinationLongitude}`;
  //   // Open Google Maps with the specified destination
  //   Linking.openURL(googleMapsUrl).catch((err) =>
  //     console.error("An error occurred", err)
  //   );
  // };

  openGoogleMaps = () => {
    const { currentCoords } = this.state;
  const school = this.props.schoolDetailsList?.school_details?.[0];

    // const destinationLatitude = 26.885243;
    // const destinationLongitude = 80.959554;
      const destinationLatitude = school?.lat;
      const destinationLongitude = school?.long;
 
  

    if (currentCoords && currentCoords.latitude && currentCoords.longitude) {
      const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${currentCoords.latitude},${currentCoords.longitude}&destination=${destinationLatitude},${destinationLongitude}`;
      Linking.openURL(googleMapsUrl).catch(err =>
        console.error("An error occurred", err)
      );
    } else {
      // fallback without origin
      const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destinationLatitude},${destinationLongitude}`;
      Linking.openURL(googleMapsUrl).catch(err =>
        console.error("An error occurred", err)
      );
    }
  };


  render() {
      const school = this.props.schoolDetailsList?.school_details?.[0];

    // const { schoolDetailsList } = this.props;

    // console.log('school Detail', schoolDetailsList)

    // // Preprocess the HTML content
    // const processedHtml = this.preprocessHtml(
    //   schoolDetailsList?.school_details[0]?.desc
    // );

    const { schoolDetailsList } = this.props;

    console.log('school Detail', schoolDetailsList);

    // Ensure schoolDetailsList and schoolDetails are defined before accessing their properties
    const schoolDetails = schoolDetailsList?.school_details?.[0];

    // Use a fallback for description if it's undefined
    const description = schoolDetails ? schoolDetails.desc : "";

    // Preprocess the HTML content
    const processedHtml = this.preprocessHtml(description);
    const dbName = this.props.students_details?.db_name?.split(".")[0];
    // const schoolDetails = this.props.schoolDetailsList?.school_details?.[0];

    const coverUri = schoolDetails?.cover_name
      ? `${Constants.API_NODE_URL}files/Schools/${dbName}/${schoolDetails.cover_name}`
      : null;


    try {
      return (
        <SafeAreaView style={myStyle.container}>
         
          <View style={myStyle.container}>
              <Header
          onPressBack={() => {
            this.props.navigation.goBack(); // ✅ Correct

            // navigation.goBack("");
          }}
          title={UpperCase("Contact Details")}
          style={{
            elevation: 4,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
            backgroundColor: Colors.whiteText,
            paddingVertical: 20,
            paddingHorizontal: 15,
          }}
        />
            {/* ********************************************TOP COMPONENT************************************** */}
            <View onLayout={(e) => this.onLayout(e)} style={{ flex: 1 }}>
              {/* <ImageBackground
                style={{ height: 300 }}
                source={{
                  uri:
                    Constants.API_NODE_URL +
                    "files/Schools/" +
                    this.props.students_details?.db_name?.split(".")[0] +
                    "/" +
                    this.props.schoolDetailsList?.school_details[0]?.cover_name,
                }}
              >
                <ImageBackground
                  style={{ height: 300 }}
                  source={require("../../assets/linear_back.png")}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      // marginTop: 14,
                      paddingVertical: 18,
                      justifyContent: "center",
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => this.props.navigation.goBack()}
                      style={{
                        position: "absolute",
                        left: 6,
                        top: 15,
                        backgroundColor: "#333",
                        height: 40,
                        width: 40,
                        margin: 10,
                        justifyContent: "center",
                        alignItems: "center",
                        borderRadius: 40,
                      }}
                    >

                      <Image
                        style={{
                          height: 20,
                          width: 20,
                          tintColor: "white",
                          resizeMode: "contain",
                        }}
                        source={require("../../assets/back.png")}
                      />

                    </TouchableOpacity>
                  </View>
                </ImageBackground>
              </ImageBackground> */}
              {coverUri ? (
                <ImageBackground style={{ height: 300 }} source={{ uri: coverUri }}>
                  <ImageBackground
                    style={{ height: 300 }}
                    source={require("../../assets/linear_back.png")}
                  >
                    {/* header content */}
                  </ImageBackground>
                </ImageBackground>
              ) : (
                <View style={{ height: 300, backgroundColor: Colors.grayColor }}>
                  {/* fallback view */}
                </View>
              )}
            </View>

            {this.state.loader ? (
              <View
                style={{
                  position: "absolute",
                  zIndex: 2000,
                  height: Dimensions.get("window").height,
                  width: "100%",
                }}
              >
                <Loader />
              </View>
            ) : null}
            <View
              style={{
                borderTopRightRadius: 20,
                borderTopLeftRadius: 20,
                backgroundColor: Colors.backgroundColor,
                flex: 2.6,
                marginTop: 30,
                paddingHorizontal: 20,
                paddingVertical: 20,
              }}
            >
              <FlatList
                showsVerticalScrollIndicator={false}
                data={this.props.schoolDetailsList.contacts_details}
                renderItem={this.renderItem}
                numColumns={2}
                ListHeaderComponent={() => {
                  return (
                    <>
                      <Text
                        style={[
                          myStyle.textBold,
                          { fontSize: 16, marginTop: 50 },
                        ]}
                      >
                        {"About"}{" "}
                      </Text>

                      {/* <Text
                        style={[
                          myStyle.textNormal,
                          {
                            fontSize: 13,
                            marginTop: 3,
                            color: Colors.grayColor,
                          },
                        ]}
                      > */}
                      {/* {this.props.schoolDetailsList?.school_details[0]?.desc} */}
                      {/* <RenderHtml
                        contentWidth={width}
                        source={{
                          html: this.props.schoolDetailsList?.school_details[0]
                            ?.desc,
                        }}
                        tagsStyles={{
                          p: { fontSize: 13, color: Colors.grayColor },
                          b: { fontSize: 13, color: Colors.grayColor },
                        }}
                      /> */}
                      <RenderHtml
                        contentWidth={width}
                        source={{
                          html: processedHtml || "<p>No description available</p>",
                        }}
                        tagsStyles={{
                          p: { fontSize: 13, color: Colors.grayColor },
                          b: { fontSize: 13, color: Colors.grayColor },
                        }}
                      />

                    </>
                  );
                }}
                keyExtractor={(item, index) => "key" + index}
                ListFooterComponent={() => {
                  return (
                    <>
                      <Text
                        onPress={this.openGoogleMaps}
                        style={[
                          myStyle.textBold,
                          { fontSize: 13, marginVertical: 5 },
                        ]}
                      >
                        {"Get Direction"}{" "}
                      </Text>
                      {/* <SchoolDetailsMap onPress={this.openGoogleMaps} /> */}
                      <SchoolDetailsMap
                        onPress={this.openGoogleMaps}
                        originCoords={{
                          // latitude: 26.887282,
                          // longitude: 80.967313,
                          latitude: parseFloat(school?.lat || 0),
                         longitude: parseFloat(school?.long || 0),
                        }}
                        // destinationCoords={{
                        //  latitude: parseFloat(school?.lat || 0),
                        //  longitude: parseFloat(school?.long || 0),
                        // }}
                      />

                    </>
                  );
                }}
              />
            </View>
            <View
              onLayout={(e) => this.onLayoutApsolute(e)}
              style={[
                {
                  backgroundColor: Colors.whiteText,
                  position: "absolute",
                  elevation: 6,
                  width: "85%",
                  alignSelf: "center",
                  // top: this.state.height - this.state.apsoluteHeight / 3,
                  top: '18%',
                  borderRadius: 20,
                  paddingTop: 17,
                },
                myStyle.myshadow2,
              ]}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    marginLeft: 5,
                  }}
                >
                  <Image
                    style={{ height: 50, width: 40 }}
                    resizeMode="contain"
                    source={{
                      uri:
                        Constants.API_NODE_URL +
                        "files/Schools/" +
                        this.props.students_details?.db_name?.split(".")[0] +
                        "/" +
                        this.props.schoolDetailsList?.school_details[0]
                          ?.logo_name,
                    }}
                  />
                </View>
                <View style={{ paddingLeft: 0, marginLeft: 7 }}>
                  <Text
                    style={[
                      myStyle.textBold,
                      {
                        fontSize: 15,
                        color: Colors.textDarkColor,
                        marginLeft: 2,
                      },
                    ]}
                  >
                    {" "}
                    {this.props.schoolDetailsList?.school_details[0]?.name}{" "}
                  </Text>
                  <Text
                    style={[
                      myStyle.textNormal,
                      {
                        color: Colors.grayColor,
                        fontSize: 12,
                        marginVertical: 3,
                        marginLeft: 0,
                        alignSelf: "baseline",
                        paddingHorizontal: 5,
                      },
                    ]}
                  >
                    {" "}
                    {
                      this.props.schoolDetailsList?.school_details[0]?.m_board
                        ?.board_name
                      
                    }{" "}
                  </Text>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Image
                      style={{
                        height: 12,
                        width: 12,
                        resizeMode: "contain",
                        marginLeft: 0,
                      }}
                      source={require("../../assets/location_red.png")}
                    />
                    <Text
                      style={[
                        myStyle.textNormal,
                        { color: Colors.grayColor, fontSize: 12 },
                      ]}
                    >
                      {" "}
                      {this.props.schoolDetailsList?.school_details[0]?.address
                        .length > 30
                        ? this.props.schoolDetailsList?.school_details[0]?.address
                          .slice(0, 40)
                          .replace(" ", "") + "..."
                        : this.props.schoolDetailsList?.school_details[0]?.address
                          .slice(0, 40)
                          .replace(" ", "")}{" "}
                    </Text>
                  </View>
                </View>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  borderTopWidth: 1,
                  height: 46,
                  marginTop: 10,
                  borderColor: Colors.lightGray,
                }}
              >
                <TouchableOpacity
                  onPress={() => this.onCallTeacher()}
                  style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    borderRightWidth: 1,
                    borderColor: Colors.lightGray,
                  }}
                >
                  <Text style={[myStyle.textNormal, { fontSize: 14 }]}>
                    {"Call"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => this.onEmailPress()}
                  style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={[myStyle.textNormal, { fontSize: 14 }]}>
                    {"Email"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </SafeAreaView>
      );
    } catch (error) {
      debugLog(error);
    }
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColor,
  },
});

const mapStateToProps = (state) => {
  const common = state.indexReducer;
  const akshita = state.indexReducerAkshita;
  const jaswant = state.indexReducerJaswant;

  return {
    schoolDetailsList: akshita.schoolDetailsList,
    students_details: common.students_details,
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      setSchoolDetailList: (list) => setSchoolDetailList(list),
      hitSchoolInfoApi: (param) => hitSchoolInfoApi(param),
    },
    dispatch
  );
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(SchoolDetailsScreen);
