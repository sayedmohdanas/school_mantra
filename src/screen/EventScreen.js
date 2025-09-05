import React, { Component } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  FlatList,
} from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../common/Colors";
import Constants, { debugLog } from "../common/Constants";
import { myStyle } from "../common/myStyle";
import { EventHeader } from "../components/EventHeader";
import {
  setEventDetails,
  setEventList,
} from "../redux_store/actions/indexActionAkshita";
import { hitEventListApi } from "../redux_store/actions/indexActionApi";
import { EventRow } from "../row_component/EventRow";

class EventScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      is_upcoming: true,
      is_past: false,
    };
  }

  // hit api fr event list
  componentDidMount() {
    this._get_data();
  }
  _get_data = async () => {
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };

    let bodyContent = JSON.stringify({
      session_data: {
        db_name: this.props.students_details.db_name.split(".")[0],
        session: this.props.students_details.session_resp[0]?.session_year,
      },
      app: 1,
    });
    let response = await fetch(Constants.API_NODE_URL + "get-event-gallery", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    });
    let data = await response.json();
    // console.log(data);
    this.props.setEventList(data);
  };
  onPressBack = () => {
    this.props.navigation.goBack();
  };

  //  on upcoming btn, set rest btn dehighlighted
  onPressUpcoming = () => {
    this.setState({
      is_upcoming: true,
      is_past: false,
    });
  };

  //  on past btn, set rest btn dehighlighted
  onPressPast = () => {
    this.setState({
      is_upcoming: false,
      is_past: true,
    });
  };

  // on press event info row
  onPressInfo = async (data) => {
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };

    let bodyContent = JSON.stringify({
      session_data: {
        db_name: this.props.students_details.db_name.split(".")[0],
        session: this.props.students_details.session_resp[0]?.session_year,
      },
      event_id: data.id,
    });
    let response = await fetch(Constants.API_NODE_URL + "get-event-details", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    });
    let res = await response.json();
    this.props.setEventDetails(res);
    this.props.navigation.navigate("EventInfo", {
      is_past: this.state.is_past,
    });
  };

  // display event details
  renderItem = (dataItem) => {
    // console.log(dataItem.item.event_date);
    return (
      <>
        <EventRow
          index={dataItem.index}
          data_row={dataItem.item}
          onPress={this.onPressInfo}
        />
      </>
    );
  };
  filterEventsFromToday(data) {
    const today = new Date();
    if (data?.rows?.length == 0) {
      return data;
    }
    if (this?.state?.is_upcoming) {
      return data?.rows?.filter((item) => {
        const eventDate = new Date(item?.event_date);
        return eventDate >= today;
      });
    } else {
      return data?.rows?.filter((item) => {
        const eventDate = new Date(item?.event_date);
        return eventDate <= today;
      });
    }
  }
  // main component
  render() {
    // Sample data
    return (
      <SafeAreaView style={myStyle.container}>
        <StatusBar hidden={false} />

        <View style={myStyle.container}>
          {/* ********************************************UPCOMING EVENTS************************************** */}
          <View style={{ flex: 1 }}>
            <EventHeader
              onPressBack={() => this.onPressBack()}
              title="Events"
              onPressUpcoming={() => this.onPressUpcoming()}
              onPressPast={() => this.onPressPast()}
              is_upcoming={this.state.is_upcoming}
              is_past={this.state.is_past}
            />
            {/* {
                            this.state.is_upcoming ?
                                <FlatList
                                    contentContainerStyle={{ paddingBottom: 60 }}
                                    data={this.props.eventList.upcoming}
                                    renderItem={this.renderItem}
                                    keyExtractor={(item, index) => 'key' + index}
                                    showsVerticalScrollIndicator={false}
                                />
                                :
                                <FlatList
                                    contentContainerStyle={{ paddingBottom: 60 }}
                                    data={this.props.eventList.past}
                                    renderItem={this.renderItem}
                                    keyExtractor={(item, index) => 'key' + index}
                                    showsVerticalScrollIndicator={false}
                                />
                        } */}
            <FlatList
              contentContainerStyle={{ paddingBottom: 60 }}
              data={this.filterEventsFromToday(this.props.eventList)}
              renderItem={this.renderItem}
              keyExtractor={(item, index) => "key" + index}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColor,
  },
  // i
});

const mapStateToProps = (state) => {
  const common = state.indexReducer;
  const akshita = state.indexReducerAkshita;
  const jaswant = state.indexReducerJaswant;
  return {
    students_details: common.students_details,
    eventList: akshita.eventList,
    eventDetails: akshita.eventDetails,
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      setEventList: (eventList) => setEventList(eventList),
      setEventDetails: (eventDetails) => setEventDetails(eventDetails),

      hitEventListApi: (param) => hitEventListApi(param),
    },
    dispatch
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(EventScreen);
