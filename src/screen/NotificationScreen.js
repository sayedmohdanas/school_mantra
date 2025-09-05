import React, { Component } from "react";
import { FlatList, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../common/Colors";
import { debugLog } from "../common/Constants";
import { myStyle } from "../common/myStyle";
import Header from "../components/Header";
import { setNotification } from "../redux_store/actions/indexActionsJaswant";
import { hitNotification } from "../redux_store/actions/indexActionApi";
import { timeSince, UpperCase } from "../common/CommonFunction";
import NoDataComponent from "../components/NoDataComponent";
class NotificationScreen extends Component {
  // for the notification details
  _renderNotification = (dataItem) => {
    return (
      <View style={myStyle.container}>
        <View
          style={{ marginVertical: 10, paddingHorizontal: 16, marginTop: 20 }}
        >
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={[myStyle.textBold, { fontSize: 13 }]}>
              {/* {dataItem.item?.notification_master?.title} */}
              {"School App"}
            </Text>
            <Text style={[myStyle.textNormal, { fontSize: 12, color: "gray" }]}>
              {timeSince(new Date(dataItem.item.createdAt)) + " ago"}
            </Text>
          </View>
          <Text style={[myStyle.textBold, { color: "gray", fontSize: 12 }]}>
            {/* {dataItem.item.message} */}
            {dataItem.item?.notification_master?.title}
          </Text>
        </View>
        <View
          style={{
            height: 1,
            marginVertical: 10,
            flex: 1,
            marginHorizontal: 16,
            backgroundColor: "lightgray",
          }}
        />
      </View>
    );
  };

  onPressBack = () => {
    this.props.navigation.goBack();
  };
  componentDidMount() {
    let params = JSON.stringify({
      user_id: this.props.students_details?.student_details[0]?.id,
      session_data: {
        db_name: this.props.students_details?.db_name.split(".")[0],
        session_year:
          this.props.students_details?.session_resp[0]?.session_year,
      },
    });
    this.props.hitNotification(params).then((res) => {
      this.props.setNotification(res?.result);
    }).catch((error) => {
      console.error(error);
    });
    // const accessToken = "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";
    // const shopDomain = "35edcf-2.myshopify.com"; // Replace with your shop's domain
    // const apiUrl = `https://${shopDomain}/admin/api/2021-10/products.json`; // You may need to adjust the API version (e.g., 2021-10)
    // // Make a GET request to fetch the product list
    // fetch(apiUrl, {
    //   method: "GET",
    //   headers: {
    //     Authorization: `Basic ${btoa(accessToken)}`, // Using Basic Auth with base64-encoded token
    //   },
    // })
    //   .then((response) => {
    //     if (response.ok) {
    //       return response.json();
    //     } else {
    //       throw new Error(`Request failed with status: ${response.status}`);
    //     }
    //   })
    //   .then((data) => {
    //     console.log(data); // Product list data
    //   })

    // https://35edcf-2.myshopify.com/products/duffy-boxing-classic-unisex-softstyle-t-shirt
  }

  render() {
      console.log('notifications', this.props.notification);

    return (
      <View style={myStyle.container}>
        <Header
          onPressBack={() => this.onPressBack()}
          title={UpperCase("Notification")}
          style={{
            elevation: 4,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
            backgroundColor: Colors.whiteText,
            paddingVertical: 20,
            paddingHorizontal: 15,
          }}
        />
        <View style={{ flex: 1,marginTop: 10 }}>
          <View style={{ flex: 1 }}>
  <FlatList
    data={this.props.notification}
    keyExtractor={(item, index) => "key" + index}
    renderItem={this._renderNotification}
    contentContainerStyle={[
      styles.contentContainer,
      this.props.notification?.length === 0 && {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
    ]}
    ListEmptyComponent={<NoDataComponent message="No Notifications Found" />}
  />
</View>

        </View>
        {/* <NoDataComponent message="No Notifications Found" /> */}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // paddingTop: 200,
  },
  contentContainer: {
    backgroundColor: "white",
  },
  itemContainer: {
    padding: 6,
    margin: 6,
    backgroundColor: "#eee",
  },
});

const mapStateToProps = (state) => {
  let common = state.indexReducer;
  let jas = state.indexReducerJaswant;

  return {
    notification: jas.notification,
    students_details: common.students_details,
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      setNotification: (notification) => setNotification(notification),
      hitNotification: (param) => hitNotification(param),
    },
    dispatch
  );
};
export default connect(mapStateToProps, mapDispatchToProps)(NotificationScreen);
