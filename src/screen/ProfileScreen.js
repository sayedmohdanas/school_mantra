import React, { Component } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";
import Colors from "../common/Colors";
import { myStyle } from "../common/myStyle";
import { setPrefs } from "../common/Prefs";
import BottomNavigation from "../components/BottomNavigation";
import Header from "../components/Header";
import MoreRow from "../components/MoreRow";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import {

  settotalpayamount,
} from "../redux_store/actions/indexActionAkshita";
class ProfileScreen extends Component {
  constructor(props) {
    super(props);
  }

  // logout btn
  onLogout = () => {
    setPrefs("user_login", "");
    setPrefs("mobile", "");
    setPrefs("email", "");
    setPrefs("name", "");
    this.props.settotalpayamount(0);
    // this.props.navigation.navigate("DashboardScreen");
    this.props.navigation.replace("SchoolCodeScreen");
  };

  onPressBack = () => {
    this.props.navigation.goBack();
  };
   onSwitchAccount = () => {
    setPrefs("user_login", "");
    setPrefs("mobile", "");
    setPrefs("email", "");
    setPrefs("name", "");
    this.props.settotalpayamount(0);
    this.props.navigation.navigate("DashboardScreen");
    // this.props.navigation.navigate("SchoolCodeScreen");
  };

  onPressBack = () => {
    this.props.navigation.goBack();
  };

  render() {
    return (
      <>
        <SafeAreaView style={myStyle.container}>
          <Header
            onPressBack={() => this.onPressBack()}
            title="Profile"
            style={{
              elevation: 2,
              borderBottomLeftRadius: 20,
              borderBottomRightRadius: 20,
              backgroundColor: Colors.whiteText,
              paddingVertical: 32,
              paddingHorizontal: 15,
            }}
          />
          <ScrollView contentContainerStyle={{ marginBottom: 50 }}>
            <View style={{ flex: 1 }}>
              <MoreRow
                image={require("../../assets/assets/SwitchAccount.png")}
                backgroundColor="#DFE6F3"
                title="Switch Account"
                onPress={() => this.onSwitchAccount()}
                mainStyle={{ marginBottom: 20 }}
                iconStyle={{ tintColor: "blue" }}
              />
              <MoreRow
                image={require("../../assets/logout.png")}
                backgroundColor="#DFE6F3"
                title="Logout"
                onPress={() => this.onLogout()}
                mainStyle={{ marginBottom: 20 }}
                iconStyle={{ tintColor: "blue" }}
              />

            </View>
          </ScrollView>
        </SafeAreaView>
        <View>
          <BottomNavigation
            navigation={this.props.navigation}
            isProfile={true}
          />
        </View>
      </>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColor,
  },
});
const mapStateToProps = (state) => {
  const akshita = state.indexReducerAkshita;
  return {
    total_pay_amt: akshita.total_pay_amt,
  };
};
const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      settotalpayamount: (amt) => settotalpayamount(amt),
    },
    dispatch
  );
};
export const ProfileScreen1Memo = connect(
  mapStateToProps,
  mapDispatchToProps
)(React.memo(ProfileScreen));

