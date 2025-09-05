import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Text,
  Image,
  Dimensions,
  ImageBackground,
  Alert,
} from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../common/Colors";
import Constants, { debugLog } from "../common/Constants";
import { myStyle } from "../common/myStyle";
import Header from "../components/Header";
import {
  setGalleryImageDetails,
  setGalleryList,
  setGalleryPager,
  setSelectedGalleryList,
} from "../redux_store/actions/indexActionAkshita";
import { hitGalleryApi } from "../redux_store/actions/indexActionApi";
import CustomSegmentControl from "../components/CustomSegmentControl";
import Font from "../common/Font";
import { verticalScale } from "../common/metrices";
import ImageSlider from "../components/ImageSlider";
import { Loader } from "../components/Loader";
import DeviceInfo from "react-native-device-info";
const GalleryScreen = ({
  gallery_list,
  isLoading,
  setGalleryList,
  setSelectedGalleryList,
  setGalleryImageDetails,
  navigation,
  students_details,
}) => {
  const [selected_media, setSelectedMedia] = useState(1);
  const [loader, setloader] = useState(false)
  const onPressBack = () => {
    navigation.goBack();
  };

  const _get_data = async () => {
    setloader(true)
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };

    let bodyContent = JSON.stringify({
      session_data: {
        db_name: students_details.db_name.split(".")[0],
        session: students_details.session_resp[0]?.session_year,
      },
      app: 1,
    });
    let response = await fetch(Constants.API_NODE_URL + "get-event-gallery", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    });
    let data = await response.json();
    // console.log("data", data);

    setloader(false)
    setGalleryList(data);
  };


  const onClickImage = (data) => {
    setGalleryImageDetails(data.item);
    navigation.navigate("ShowImageScreen");
  };

  // for the list of gallery images
  const _renderItem = (data) => {
    return (
      <View style={{ marginHorizontal: 28, marginBottom: 10 }}>
        <CustomSegmentControl get_value={(e) => setSelectedMedia(e)} />
      </View>
    );
  };

  // show selected gallery image
  const _renderItem2 = (data) => {
    return (
      <View
        style={{
          // width: data.item.title == "College" ? 200 : 150,
          marginRight: 10,
          borderRadius: 20,
          alignItems: "center",
        }}
      >
        <TouchableOpacity onPress={() => onClickImage(data)}>
          <Image
            style={{
              height: 120,
              // width: data.item.title == "College" ? 200 : 150,
              borderRadius: 20,
              resizeMode: "stretch",
            }}
            source={{
              uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEqlmVFJweZ5FMzz4AvyLOdnjkPK-MdttlIQ&usqp=CAU",
            }}
          />
        </TouchableOpacity>
      </View>
    );
  };
  const _renderHeader = (data) => {
    console.log('gallery_list======>>>>',gallery_list);
    
    if (gallery_list && gallery_list?.rows?.length > 0) {
      const mediaWithMostLikes = getMediaWithMostLikes(gallery_list?.rows);
      console.log('madiaWithMosklikes=========>>>',mediaWithMostLikes);
      
      return (
        <View style={{ height: DeviceInfo.isTablet() ? 230 : 170, marginHorizontal: 14, marginTop: 20 }}>
          <ImageSlider images={mediaWithMostLikes.slice(0, 4)} autoScrollInterval={2000} />
        </View>
      );
    }
  };

  const _galleryCollection = useCallback(
    ({ item }) => {
      // console.log(Constants.IMAGE_NODE_URL +
      //   students_details?.db_name.split(".")[0] +
      //   "/Website/Events/" + item?.id + '_' + item?.title?.replaceAll(/\s+/g, "") + "/" + '100x100_' +
      //   item?.event_media?.filter((e) => e.media_type == 1)[0]
      //     ?.media_name);

 const baseUrl = `${Constants.IMAGE_NODE_URL}${students_details?.db_name?.split(".")[0]}/Website/Events/`;

// Only add _title if title exists
const safeTitle = item?.title ? `_${item.title.replaceAll(/\s+/g, "")}` : "";
const eventPath = `${item?.id}${safeTitle}/`;

const mediaItem = item?.event_media?.find((e) => e.media_type == 1);
const fileName = mediaItem?.cover_photo || item?.cover_photo;

let finalUri;
if (fileName) {
  finalUri = `${baseUrl}${eventPath}100x100_${encodeURIComponent(fileName)}`;
} else {
  finalUri = "https://content-management-files.canva.com/cdn-cgi/image/f=auto,q=70/12bba4f7-aae6-41e8-b286-e019bf04c46b/youtubesizeguidethumb2x.png";
}

console.log("Final Image URI:", finalUri);
console.log("item-in first screen :", item);
console.log("item-in first item?.cover_photo :", item?.cover_photo);


                            


      return (
        <>
          {selected_media != 3 ? (
            <TouchableOpacity
              onPress={() => {
                navigation.navigate("ImageList", {
                  heading: item.title,
                  media: item?.event_media?.filter(
                    (e) => e.media_type == selected_media
                  ),
                  media_type: selected_media,
                  event_id: item.id,
                  
                });
              }}
              style={[
                myStyle.myshadow,
                {
                  height: 248,
                  elevation: 4,
                  marginHorizontal: 5,
                  backgroundColor: Colors.whiteText,
                  flex: 1,
                  marginVertical: 5,
                  borderRadius: 10,
                },
              ]}
            >
              <View>
                <ImageBackground
                  style={{ height: 200, width: "100%" }}
                  source={{
                    uri:
                     finalUri
                  }}
                  resizeMode="cover"
                >
                  <View
                    style={{ height: 200, backgroundColor: "rgba(0,0,0,0.4)" }}
                  />
                </ImageBackground>
              </View>
              <View style={{ flex: 1, marginTop: 6, marginHorizontal: 10 }}>
                <Text
                  style={{
                    fontSize: 15,
                    color: Colors.textColor,
                    fontFamily: Font.LAOUI_BOLD,
                    fontWeight: "700",
                  }}
                >
                  {item.title?.length > 12 ? item.title.slice(0, 12) + '...' : item.title}
                </Text>
                <Text
                  style={{
                    fontSize: 10,
                    color: Colors.grayColor,
                    fontWeight: "600",
                    paddingTop: 4,
                  }}
                >
                  {
                    item?.event_media?.filter(
                      (e) => e.media_type == selected_media
                    ).length
                  }
                  {selected_media == 1 ? " photo" : " video"}
                </Text>
              </View>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity
                style={{ borderWidth: 2, borderColor: Colors.lightGray }}
                onPress={() => {
                  navigation.navigate("ShowImage", {
                    image:
                      Constants.IMAGE_NODE_URL +
                      students_details?.db_name.split(".")[0] +
                      "/Website/Events/" + item?.id + '_' + item?.title?.replaceAll(/\s+/g, "") + '/' +
                      item?.media_name,
                    media_id: 3,
                    media_type: 3,
                    event_id: item.event_id,
                    heading: "My Fav",
                    data: filter_data(gallery_list),
                  });
                }}
              >

                <Image
                  source={{
                    uri:
                      item?.media_type == 1
                        ? Constants.IMAGE_NODE_URL +
                        students_details?.db_name.split(".")[0] +
                        "/Website/Events/" + item?.id + '_' + item?.title?.replaceAll(/\s+/g, "") + '/' +
                        item?.media_name
                        : "https://content-management-files.canva.com/cdn-cgi/image/f=auto,q=70/12bba4f7-aae6-41e8-b286-e019bf04c46b/youtubesizeguidethumb2x.png",
                  }}
                  style={{
                    width: Dimensions.get("window").width / 3.22, // Divide the screen width by the number of columns
                    height: verticalScale(120), // Adjust the height as needed
                  }}
                />

              </TouchableOpacity>
            </>
          )}
        </>
      );
    },
    [selected_media]
  );
  const filter_data = (data) => {

    if (selected_media == 3) {
      return data?.rows?.flatMap((item) => {
        const event_id = item.id;
        return item.event_media
          .filter((medias) =>
            medias.my_fav_media?.some(
              (fav) =>
                fav.reg_no == students_details?.student_details[0]?.id
            )
          )
          .map((media) => ({
            id: media.id,
            event_id,
            media_name: media.media_name,
            media_type: media.media_type,
            my_fav_media: [
              media.my_fav_media.find(
                (fav) =>
                  fav.reg_no == students_details?.student_details[0]?.id
              ),
            ], // Return the matching object
          }));
      });
    } else {
      return data?.rows?.filter((item) => {
        const hasMediaType1 = item?.event_media?.some(
          (e) => e?.media_type == selected_media
        );
        return hasMediaType1;
      });
    }
  };



  function getMediaWithMostLikes(data) {
    let maxLikes = -1;
    let mediaWithMostLikes = [];

    for (const item of data) {
      for (const media of item.event_media) {
        // console.log(item?.id);
        // console.log(item?.title?.replaceAll(/\s+/g, ""));

        // console.log(Constants.IMAGE_NODE_URL +
        //   students_details?.db_name.split(".")[0] +
        //   "/Website/Events/" +item?.id+'_'+item?.title?.replaceAll(/\s+/g, "")+'/'+ media.media_name);

        if (media.media_type === 1 && Number(media.total_likes) > maxLikes) {
          maxLikes = Number(media.total_likes);
          mediaWithMostLikes = [Constants.IMAGE_NODE_URL +
            students_details?.db_name.split(".")[0] +
            "/Website/Events/" + item?.id + '_' + item?.title?.replaceAll(/\s+/g, "") + '/' + media.media_name];
        } else if (
          media.media_type === 1 &&
          Number(media.total_likes) === maxLikes
        ) {
          mediaWithMostLikes.push(Constants.IMAGE_NODE_URL +
            students_details?.db_name.split(".")[0] +
            "/Website/Events/" + item?.id + '_' + item?.title?.replaceAll(/\s+/g, "") + '/' + media.media_name);
        }
      }
    }

    return mediaWithMostLikes;
  }



  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", async () => {
      // The screen is focused
      // Call any action
      _get_data();
    });
    // Return the function to unsubscribe from the event so it gets removed on unmount
    return unsubscribe;
  }, [navigation]);

  return (
    <SafeAreaView
      style={[styles.container, { justifyContent: "space-between" }]}
    >
      <View style={myStyle.container}>

        <Header
          onPressBack={() => onPressBack()}
          title="Gallery"
          style={{
            elevation: 2,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
            backgroundColor: Colors.whiteText,
            paddingVertical: 16,
            paddingHorizontal: 15,
          }}
        />

        <FlatList
          data={gallery_list && gallery_list?.rows?.length > 0 && gallery_list?.rows?.slice(0, 1)}
          renderItem={_renderItem}
          keyExtractor={(item, index) => "key" + index}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={_renderHeader}
          ListFooterComponent={() => {
            return (
              <View style={{ marginHorizontal: 10 }}>
                <FlatList
                  numColumns={selected_media == 3 ? 3 : 2}
                  horizontal={false}
                  data={filter_data(gallery_list)}
                  renderItem={_galleryCollection}
                />
              </View>
            );
          }}
        />

      </View>
      {loader ? <Loader /> : null}
    </SafeAreaView>
  );
};

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColor,
  },
});

const mapStateToProps = (state) => {
  const common = state.indexReducer;
  const akshita = state.indexReducerAkshita;
  return {
    gallery_list: akshita.gallery_list,
    gallery_pager: akshita.gallery_pager,
    isLoading: common.isLoading,
    students_details: common.students_details,
    // setGalleryImageDetails: akshita.setGalleryImageDetails
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      setGalleryList: (gallery_list) => setGalleryList(gallery_list),
      setGalleryPager: (pager_list) => setGalleryPager(pager_list),
      setSelectedGalleryList: (list) => setSelectedGalleryList(list),

      setGalleryImageDetails: (set_image) => setGalleryImageDetails(set_image),
      hitGalleryApi: (param) => hitGalleryApi(param),
    },
    dispatch
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(GalleryScreen);
