import React, { useRef, useState } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ImageBackground,
  ScrollView,
  PermissionsAndroid,
  Share,
  ToastAndroid,
  FlatList,
  Dimensions,
} from "react-native";
import Colors from "../common/Colors";
import { myStyle } from "../common/myStyle";
import Header from "../components/Header";
import RNFS from "react-native-fs";
import Constants, { debugLog } from "../common/Constants";
import Video from "react-native-video";
import ReactNativeBlobUtil from "react-native-blob-util";
import Slider from "@react-native-community/slider";
import { verticalScale } from "../common/metrices";
import { useSelector } from "react-redux";
const ImageListScreen = ({ navigation, route }) => {
  const { heading, media, event_id } = route.params;

  const video = useRef();
  const [currentVisibleIndex, setCurrentVisibleIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setmuted] = useState(false);
  const redux_data = useSelector((state) => state.indexReducer);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loader, setloader] = useState(true);
  const onPressBack = () => {
    navigation.goBack();
  };

  // console.log('media==========================================================>>>>>>>',medyzz);
  
  const shareImage = (imageUrl) => {
    Share.share({
      title: "Image URL",
      message:
        "Check out this image\n" +
        "https://images.herzindagi.info/image/2023/Jan/74th-republic-day-2.jpg",
    })
      .then((result) => {
        if (result.action === Share.sharedAction) {
          if (result.activityType) {
            // Shared successfully
            console.log(`Shared via ${result.activityType}`);
          } else {
            // Shared successfully without specifying activity type
            console.log("Shared successfully");
          }
        } else if (result.action === Share.dismissedAction) {
          // Share dialog dismissed
          console.log("Share canceled");
        }
      })
      .catch((error) => {
        console.error("Error sharing:", error);
      });
  };

  const requestStoragePermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        // Permission granted, you can now download the image
        downloadImage();
      } else {
        // Permission denied
        console.warn("Permission denied");
      }
    } catch (err) {
      console.error("Error requesting permission:", err);
    }
  };
  const downloadImage = () => {
    const sources =
      "https://images.herzindagi.info/image/2023/Jan/74th-republic-day-2.jpg"; // Replace with your image URL
    let dirs = ReactNativeBlobUtil.fs.dirs;
    ReactNativeBlobUtil.config({
      fileCache: true,
      appendExt: "jpg",
      path: `${dirs.DocumentDir}`,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        title: "React-native",
        description: "File downloaded by download manager.",
        mime: "application/jpg",
      },
    })
      .fetch("GET", sources)
      .then((res) => {
        if (res.data) {
          ToastAndroid.show("Image Downloaded", ToastAndroid.SHORT);
          const filePath = res.path();
          let options = {
            type: "application/jpg",
            url: filePath,
            saveToFiles: true,
          };
        }
      })
      .catch((err) => console.log("BLOB ERROR -> ", err));
  };
  const onVideoProgress = (data) => {
    setCurrentTime(data.currentTime);
  };
  const onVideoLoad = (data) => {
    setDuration(data.duration);
  };
  const onSeekSliderValueChange = (value) => {
    video.current.seek(value);
  };
  const numColumns = 4;
  renderItem = ({ item, index }) => {
     const imageUrl = item?.media_type == 1
    ? Constants.IMAGE_NODE_URL +
      redux_data.students_details?.db_name.split(".")[0] +
      "/Website/Events/" + event_id + '_' + heading?.replaceAll(/\s+/g, "") + '/' +
item?.media_name?.replace(/\s+/g, "")
    : "https://content-management-files.canva.com/cdn-cgi/image/f=auto,q=70/12bba4f7-aae6-41e8-b286-e019bf04c46b/youtubesizeguidethumb2x.png";

  console.log(item,"Image URL---list:", imageUrl);
    return (
      <>
        <TouchableOpacity
          style={{ borderWidth: 2, borderColor: Colors.lightGray }}
          onPress={() => {
            navigation.navigate("ShowImage", {
              image:
                Constants.IMAGE_NODE_URL +
                redux_data.students_details?.db_name.split(".")[0] +
                "/Website/Events/" + event_id + '_' + heading?.replaceAll(/\s+/g, "") + '/' +
              item?.media_name,
              media_type: item?.media_type,
              media_id: item?.id,
              media: media.filter((e) => {
                return e.id == item?.id;
              }),
              event_id: event_id,
              data: media,
              heading: heading,
              index: index,
            });
          }}
        >
          <Image
            source={{
              uri:
                item?.media_type == 1
                  ? Constants.IMAGE_NODE_URL +
                  redux_data.students_details?.db_name.split(".")[0] +
                  "/Website/Events/" +event_id + '_' + heading?.replaceAll(/\s+/g, "") + '/' +
item?.media_name?.replace(/\s+/g, "")
                  : "https://content-management-files.canva.com/cdn-cgi/image/f=auto,q=70/12bba4f7-aae6-41e8-b286-e019bf04c46b/youtubesizeguidethumb2x.png",
            }}
            resizeMode="cover"
            style={{
              width: Dimensions.get("window").width / numColumns, // Divide the screen width by the number of columns
              height: verticalScale(110), // Adjust the height as needed
            }}
          />
        </TouchableOpacity>
      </>
    );
  };

  const _videoplay = () => {
    paused ? setPaused(false) : setPaused(true);
  };
  const _mute = () => {
    muted ? setmuted(false) : setmuted(true);
  };

  const onViewCallBack = React.useCallback((viewableItems) => {
    setCurrentVisibleIndex(viewableItems?.viewableItems[0]?.index);
  }, []); // any dependencies that require the function to be "redeclared"

  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 90 });

  return (
    <>
      <SafeAreaView
        style={[styles.container, { justifyContent: "space-between" }]}
      >
        <View style={myStyle.container}>
          <Header
            onPressBack={onPressBack}
            title={heading}
            style={{
              elevation: 2,
              borderBottomLeftRadius: 20,
              borderBottomRightRadius: 20,
              backgroundColor: Colors.whiteText,
              paddingVertical: 16,
              paddingHorizontal: 15,
            }}
          />
          <View style={{ marginHorizontal: 5, marginVertical: 10 }}>
            <FlatList
              data={media}
              renderItem={this.renderItem}
              numColumns={numColumns}
            />
          </View>
        </View>
      </SafeAreaView>
    </>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColor,
  },
});
//   const ZoomableImage = ({ imageUrl }) => {
//     const scale = useRef(new Value(1)).current;
//     const lastScale = useRef(new Value(1)).current;
//     const baseScale = useRef(new Value(1)).current;
//     const scaleOffset = useRef(new Value(0)).current;

//     const onPinchGestureEvent = Animated.event(
//       [
//         {
//           nativeEvent: { scale: scale },
//         },
//       ],
//       { useNativeDriver: false }
//     );

//     const onPinchHandlerStateChange = Animated.event(
//       [
//         {
//           nativeEvent: { state: scaleOffset },
//         },
//       ],
//       { useNativeDriver: false }
//     );

//     const onPinchHandlerStateEnd = () => {
//       lastScale.value = cond(
//         eq(scaleOffset, State.END),
//         [
//           set(baseScale, scale),
//           scale,
//           set(scale, cond(eq(scale, 1), 1, scale)),
//           scale,
//         ],
//         lastScale.value
//       );
//     };

//     const windowWidth = Dimensions.get('window').width;
//     const windowHeight = Dimensions.get('window').height;

//     return (
//       <PinchGestureHandler
//         onGestureEvent={onPinchGestureEvent}
//         onHandlerStateChange={onPinchHandlerStateChange}
//         onHandlerStateChange={onPinchHandlerStateEnd}
//       >
//         <Animated.View style={{ flex: 1 }}>
//           <Animated.View
//             style={{
//               ...styles.imageContainer,
//               transform: [{ scale: cond(eq(scale, 1), 1, scale) }],
//             }}
//           >
//             <Image
//               source={{ uri: imageUrl }}
//               style={{
//                 width: windowWidth,
//                 height: windowHeight,
//                 flex: 1,
//               }}
//               resizeMode="contain"
//             />
//           </Animated.View>
//         </Animated.View>
//       </PinchGestureHandler>
//     );
//   };

export default ImageListScreen;
