// import React, { useEffect, useRef, useState } from "react";
// import {
//   View,
//   SafeAreaView,
//   StyleSheet,
//   ImageBackground,
//   TouchableOpacity,
//   Dimensions,
//   Image,
//   PermissionsAndroid,
//   Share,
//   Alert,
// } from "react-native";
// import { myStyle } from "../common/myStyle";
// import Colors from "../common/Colors";
// import Video from "react-native-video";
// import Header from "../components/Header";
// import ReactNativeBlobUtil from "react-native-blob-util";
// import { debugLog } from "../common/Constants";
// const ShowImage = ({ navigation, route }) => {
//   const video = useRef();
//   const onVideoProgress = (data) => {
//     setCurrentTime(data.currentTime);
//   };
//   const onVideoLoad = (data) => {
//     setDuration(data.duration);
//   };
//   const onSeekSliderValueChange = (value) => {
//     video.current.seek(value);
//   };
//   const [liked, setliked] = useState(false);
//   const [currentVisibleIndex, setCurrentVisibleIndex] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const [muted, setmuted] = useState(false);
//   const [currentTime, setCurrentTime] = useState(0);
//   const [duration, setDuration] = useState(0);
//   const [loader, setloader] = useState(true);
//   const [media_data, setmedia_data] = useState([]);
//   const { image, media_type, media_id, event_id } = route.params;
// const LikeMedia = async () => {
//   let headersList = {
//     Accept: "*/*",
//     "User-Agent": "Thunder Client (https://www.thunderclient.com)",
//     "Content-Type": "application/json",
//   };

//   let bodyContent = JSON.stringify({
//     media_id: media_id,
//     reg_no: "7",
//     session_data: {
//       db_name: "testing",
//       session: "2023-24",
//     },
//   });

//   let response = await fetch("http://192.168.29.136:5500/v1/like-media", {
//     method: "POST",
//     body: bodyContent,
//     headers: headersList,
//   });

//   let data = await response.json();
//   if (data.status == 1) {
//     _get_data();
//   }
// };
// const RemoveLikeMedia = async () => {
//   let headersList = {
//     Accept: "*/*",
//     "User-Agent": "Thunder Client (https://www.thunderclient.com)",
//     "Content-Type": "application/json",
//   };
//   const liked_id = media_data[0].my_fav_media.map((e) => {
//     if (e.reg_no == 7) {
//       return e.id;
//     }
//   });
//   let bodyContent = JSON.stringify({
//     id: liked_id[0],
//     session_data: {
//       session: "2023-24",
//       db_name: "testing",
//     },
//   });
//   let response = await fetch(
//     "http://192.168.29.136:5500/v1/remove-liked-media",
//     {
//       method: "POST",
//       body: bodyContent,
//       headers: headersList,
//     }
//   );
//   let data = await response.json();
//   debugLog(data);
//   if (data.status == 1) {
//     _get_data();
//   }
// };
//   const onPressBack = () => {
//     navigation.goBack("");
//   };
//   const shareImage = (imageUrl) => {
//     Share.share({
//       title: "Image URL",
//       message: "Check out this image\n" + image,
//     })
//       .then((result) => {
//         if (result.action === Share.sharedAction) {
//           if (result.activityType) {
//             // Shared successfully
//             console.log(`Shared via ${result.activityType}`);
//           } else {
//             // Shared successfully without specifying activity type
//             console.log("Shared successfully");
//           }
//         } else if (result.action === Share.dismissedAction) {
//           // Share dialog dismissed
//           console.log("Share canceled");
//         }
//       })
//       .catch((error) => {
//         console.error("Error sharing:", error);
//       });
//   };
//   const requestStoragePermission = async () => {
//     try {
//       const granted = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
//       );
//       if (granted === PermissionsAndroid.RESULTS.GRANTED) {
//         // Permission granted, you can now download the image
//         downloadImage();
//       } else {
//         // Permission denied
//         console.warn("Permission denied");
//       }
//     } catch (err) {
//       console.error("Error requesting permission:", err);
//     }
//   };
//   const downloadImage = () => {
//     const sources = image; // Replace with your image URL
//     let dirs = ReactNativeBlobUtil.fs.dirs;
//     ReactNativeBlobUtil.config({
//       fileCache: true,
//       appendExt: "jpg",
//       path: `${dirs.DocumentDir}`,
//       addAndroidDownloads: {
//         useDownloadManager: true,
//         notification: true,
//         title: "React-native",
//         description: "File downloaded by download manager.",
//         mime: "application/jpg",
//       },
//     })
//       .fetch("GET", sources)
//       .then((res) => {
//         if (res.data) {
//           ToastAndroid.show("Image Downloaded", ToastAndroid.SHORT);
//           const filePath = res.path();
//           let options = {
//             type: "application/jpg",
//             url: filePath,
//             saveToFiles: true,
//           };
//         }
//       })
//       .catch((err) => console.log("BLOB ERROR -> ", err));
//   };
//   const _videoplay = () => {
//     paused ? setPaused(false) : setPaused(true);
//   };
//   const _mute = () => {
//     muted ? setmuted(false) : setmuted(true);
//   };
//   const _get_data = async () => {
//     let headersList = {
//       Accept: "*/*",
//       "User-Agent": "Thunder Client (https://www.thunderclient.com)",
//       "Content-Type": "application/json",
//     };

//     let bodyContent = JSON.stringify({
//       app: 1,
//     });

//     let response = await fetch(
//       "http://192.168.29.136:5500/v1/get-event-gallery",
//       {
//         method: "POST",
//         body: bodyContent,
//         headers: headersList,
//       }
//     );

//     let data = await response.json();
//     const filter_data = data.filter((e) => {
//       const a = e.id == event_id;
//       return a;
//     });
//     const c = filter_data.map((e) => {
//       const hasMediaType1 = e?.event_media?.filter((e) => e?.id == media_id)[0];
//       // Only return the item if it has media with media_type 1
//       return hasMediaType1;
//     });
//     setmedia_data(c);
//     const d = c[0].my_fav_media.map((e) => {
//       return e.reg_no == "7";
//     });
//     setliked(d.length > 0 ? true : false);
//   };
//   useEffect(() => {
//     _get_data();
//   }, []);
//   return (
//     <>
//       <SafeAreaView
//         style={[styles.container, { justifyContent: "space-between" }]}
//       >
//         <View style={myStyle.container}>
//           <Header
//             onPressBack={onPressBack}
//             title={"Heading"}
//             style={{
//               elevation: 2,
//               borderBottomLeftRadius: 20,
//               borderBottomRightRadius: 20,
//               backgroundColor: Colors.whiteText,
//               paddingVertical: 16,
//               paddingHorizontal: 15,
//             }}
//           />
//           {media_type == 1 ? (
//             <ImageBackground
//               style={{
//                 flex: 1,
//                 width: "100%",
//               }}
//               source={{
//                 uri: image,
//               }}
//               resizeMode="stretch"
//             ></ImageBackground>
//           ) : (
//             <TouchableOpacity
//               style={{
//                 flex: 1,
//                 justifyContent: "center",
//                 alignItems: "center",
//               }}
//               onPress={_videoplay}
//             >
//               <Video
// onLoad={onVideoLoad}
// onProgress={onVideoProgress}
// ref={(ref) => (video.current = ref)}
// source={{
//   uri: image,
// }}
// style={{
//   position: "absolute",
//   top: 0,
//   left: 0,
//   right: 0,
//   bottom: 0,

//   backgroundColor: "rgba(0,0,0,0.8)",
// }}
// resizeMode="cover"
// muted={true}
// repeat={true}
// paused={paused}
// poster={
//   "https://content-management-files.canva.com/cdn-cgi/image/f=auto,q=70/12bba4f7-aae6-41e8-b286-e019bf04c46b/youtubesizeguidethumb2x.png"
// }
// posterResizeMode={"contain"}
// volume={100}
//               />
//             </TouchableOpacity>
//           )}
//           <View
//             style={{
//               height: 50,
//               flexDirection: "row",
//               marginTop: 7,
//               borderBottomWidth: 2,
//               borderColor: Colors.lightGray,
//             }}
//           >
//             {liked == true ? (
//               <TouchableOpacity
//                 onPress={RemoveLikeMedia}
//                 style={{
//                   flexDirection: "row",
//                   marginHorizontal: 8,
//                   alignItems: "center",
//                   justifyContent: "center",
//                 }}
//               >
//                 <View>
//                   <Image
//                     source={require("../../assets/hearts.png")}
//                     style={{ height: 25, width: 25, tintColor: Colors.red }}
//                     resizeMode="contain"
//                   />
//                 </View>
//               </TouchableOpacity>
//             ) : (
//               <TouchableOpacity
//                 onPress={LikeMedia}
//                 style={{
//                   flexDirection: "row",
//                   marginHorizontal: 8,
//                   alignItems: "center",
//                   justifyContent: "center",
//                 }}
//               >
//                 <View>
//                   <Image
//                     source={require("../../assets/heart2.png")}
//                     style={{ height: 25, width: 25 }}
//                     resizeMode="contain"
//                   />
//                 </View>
//               </TouchableOpacity>
//             )}
//             <View
//               style={{
//                 flexDirection: "row",
//                 marginHorizontal: 8,
//                 alignItems: "center",
//                 justifyContent: "center",
//               }}
//             >
//               <TouchableOpacity onPress={shareImage}>
//                 <Image
//                   source={require("../../assets/share.png")}
//                   style={{
//                     height: 25,
//                     width: 25,
//                     tintColor: Colors.textDarkColor,
//                   }}
//                   resizeMode="contain"
//                 />
//               </TouchableOpacity>
//             </View>
//             <View
//               style={{
//                 flexDirection: "row",
//                 marginHorizontal: 16,
//                 alignItems: "center",
//                 justifyContent: "flex-end",
//                 flex: 1,
//               }}
//             >
//               <TouchableOpacity onPress={requestStoragePermission}>
//                 <Image
//                   source={require("../../assets/downloads.png")}
//                   style={{
//                     height: 20,
//                     width: 20,
//                     tintColor: Colors.textDarkColor,
//                   }}
//                   resizeMode="contain"
//                 />
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </SafeAreaView>
//     </>
//   );
// };
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.backgroundColor,
//   },
// });
// export default ShowImage;

// New  Update
import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  View,
  SafeAreaView,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
  Image,
  PermissionsAndroid,
  Share,
  FlatList,
  Alert,
  Platform,
} from "react-native";
import Video from "react-native-video";
import Header from "../components/Header";
import Constants, { debugLog } from "../common/Constants";
import Colors from "../common/Colors";
import { myStyle } from "../common/myStyle";
import { useSelector } from "react-redux";
import { PERMISSIONS, RESULTS, request } from "react-native-permissions";
import ViewShot, { captureRef } from "react-native-view-shot";
import axios from "axios";
const mediaItemStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageBackground: {
    height: "100%",
    width: Dimensions.get("window").width,
  },
  videoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  bottomBar: {
    height: 50,
    flexDirection: "row",
    width: "100%",
    marginTop: 7,
    bottom: 0,
    borderBottomWidth: 2,
    backgroundColor: Colors.whiteText,
    borderColor: Colors.lightGray,
    position: "absolute",
  },
  actionButton: {
    flexDirection: "row",
    marginHorizontal: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  actionIcon: {
    height: 25,
    width: 25,
  },
  // Add styles for Share and Download buttons here if needed
});

const MediaItem = ({
  item,
  onLikeMedia,
  onRemoveLikeMedia,
  onShareImage,
  onRequestStoragePermission,
  onVideoPlay,
  index,
  db_name,
  reg_no,
  heading
}) => {
  const [play_index, setplayable_index] = useState(0);
  const isLiked = item?.my_fav_media?.some((e) => e.reg_no == reg_no);
  const video = useRef();
  return (
    <>
      {item.media_type === 1 ? (
        <ImageBackground
          style={mediaItemStyles.imageBackground}
          source={{
            uri:
              Constants.IMAGE_NODE_URL +
              db_name +
              "/Website/Events/" + item?.event_id + '_' + heading + '/' +
              item.media_name?.replace(/\s+/g, ""),
          }}
          resizeMode="contain"
        ></ImageBackground>
      ) : (
        <TouchableOpacity
          style={mediaItemStyles.videoContainer}
          onPress={onVideoPlay}
        >
          <Video
            ref={(ref) => (video.current = ref)}
            source={{
              uri:
                Constants.IMAGE_NODE_URL +
                db_name +
                "/Website/Events/Website/" + item?.event_id + '_' + heading + '/' +
                item.media_name,
            }}
            style={{
              height: "100%",
              width: Dimensions.get("window").width,
            }}
            resizeMode="cover"
            muted={true}
            repeat={true}
            paused={index == play_index ? false : true}
            poster={
              "https://content-management-files.canva.com/cdn-cgi/image/f=auto,q=70/12bba4f7-aae6-41e8-b286-e019bf04c46b/youtubesizeguidethumb2x.png"
            }
            posterResizeMode={"contain"}
            volume={100}
          />
        </TouchableOpacity>
      )}
      <View style={mediaItemStyles.bottomBar}>
        {isLiked ? (
          <TouchableOpacity
            onPress={() => {
              onRemoveLikeMedia(item);
              console.log('like button click')
            }}
            style={mediaItemStyles.actionButton}
          >
            <Image
              source={require("../../assets/hearts.png")}
              style={[mediaItemStyles.actionIcon, { tintColor: Colors.red }]}
              resizeMode="contain"
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => {
              onLikeMedia(item);
              console.log('like button click')
            }}
            style={mediaItemStyles.actionButton}
          >
            <Image
              source={require("../../assets/heart2.png")}
              style={mediaItemStyles.actionIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
        <View
          style={{
            flexDirection: "row",
            marginHorizontal: 8,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <TouchableOpacity onPress={onShareImage}>
            <Image
              source={require("../../assets/share.png")}
              style={{
                height: 25,
                width: 25,
                tintColor: Colors.textDarkColor,
              }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <View
          style={{
            flexDirection: "row",
            marginHorizontal: 16,
            alignItems: "center",
            justifyContent: "flex-end",
            flex: 1,
          }}
        >
          <TouchableOpacity onPress={onRequestStoragePermission}>
            <Image
              source={require("../../assets/downloads.png")}
              style={{
                height: 20,
                width: 20,
                tintColor: Colors.textDarkColor,
              }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};
const ShowImage = ({ navigation, route }) => {
  const video = useRef();
  const [liked, setLiked] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loader, setLoader] = useState(true);
  const [mediaData, setMediaData] = useState([]);
  const [mediadata, setmediadata] = useState([]);
  const { event_id, heading, index, media_id, data, media_type, } = route.params;
  const redux_data = useSelector((state) => state.indexReducer);
  // redux_data?.students_details?.session_resp[0]?.session_year



  const LikeMedia = async (id) => {
    try {
      console.log('id===>', id);

      let bodyContent = {
        media_id: id,
        reg_no: redux_data?.students_details?.student_details[0]?.id,
        session_data: {
          db_name: redux_data?.students_details?.db_name?.split(".")[0],
          session_year: redux_data?.students_details?.session_resp[0]?.session_year,
        },
      };

      let response = await axios.post(Constants.API_NODE_URL + "like-media", bodyContent, {
        headers: {
          Accept: "*/*",
          "User-Agent": "Thunder Client (https://www.thunderclient.com)",
          "Content-Type": "application/json",
        },
      });

      console.log('response===>', response)

      if (response.data.status === 1) {
        _get_data();
      }
    } catch (error) {
      console.error("Error liking media:", error);
    }
  };



  const RemoveLikeMedia = async (id) => {
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };
    let bodyContent = JSON.stringify({
      id: id[0].id,
      session_data: {
        db_name: redux_data?.students_details?.db_name?.split(".")[0],
        session_year:
          redux_data?.students_details?.session_resp[0]?.session_year,
      },
    });
    let response = await fetch(Constants.API_NODE_URL + "remove-liked-media", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    });
    let data = await response.json();
    if (data.status == 1) {
      _get_data();
    }
  };
  const ref = useRef();

  const shareImage = async (imageUrl) => {
    // Share.share({
    //   title: "Image URL",
    //   message: "Check out this image\n" + imageUrl,
    // })
    //   .then((result) => {
    //     if (result.action === Share.sharedAction) {
    //       if (result.activityType) {
    //         // Shared successfully
    //         console.log(`Shared via ${result.activityType}`);
    //       } else {
    //         // Shared successfully without specifying activity type
    //         console.log("Shared successfully");
    //       }
    //     } else if (result.action === Share.dismissedAction) {
    //       // Share dialog dismissed
    //       console.log("Share canceled");
    //     }
    //   })
    //   .catch((error) => {
    //     console.error("Error sharing:", error);
    //   });
    try {
      const uri = await captureRef(ref, {
        format: "png",
        quality: 0.7,
      });
      await Share.share({ url: uri });
    } catch (e) {
      console.log(e);
    }
  };
  // const requestStoragePermission = async () => {
  //   if (Platform.OS === "android") {
  //     try {
  //       const granted = await PermissionsAndroid.request(
  //         PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
  //       );
  //       if (granted === PermissionsAndroid.RESULTS.GRANTED) {
  //         // Permission granted, download the image
  //         downloadImage();
  //       } else {
  //         console.warn("Permission denied");
  //       }
  //     } catch (err) {
  //       console.error("Error requesting permission:", err);
  //     }
  //   } else if (Platform.OS === "ios") {
  //     try {
  //       const result = await request(PERMISSIONS.IOS.PHOTO_LIBRARY_ADD_ONLY);
  //       if (result === RESULTS.GRANTED) {
  //         // Permission granted, download the image
  //         downloadImage();
  //       } else {
  //         console.warn("Permission denied");
  //       }
  //     } catch (err) {
  //       console.error("Error requesting permission:", err);
  //     }
  //   }
  // };

  const requestStoragePermission = async () => {
    if (Platform.OS === "android") {
      try {
        if (Platform.Version >= 20) {
          // Android 11+ (API 30+)
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            // Permission granted, download the image
            downloadImage();
          } else {
            console.warn(granted)
            // console.warn("Permission denied");
          }
        } else {
          // Android below 11
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            // Permission granted, download the image
            downloadImage();
          } else {
            console.warn("Permission denied");
          }
        }
      } catch (err) {
        console.error("Error requesting permission:", err);
      }
    } else if (Platform.OS === "ios") {
      try {
        const result = await request(PERMISSIONS.IOS.PHOTO_LIBRARY_ADD_ONLY);
        if (result === RESULTS.GRANTED) {
          // Permission granted, download the image
          downloadImage();
        } else {
          console.warn("Permission denied");
        }
      } catch (err) {
        console.error("Error requesting permission:", err);
      }
    }
  };

  const downloadImage = () => {
    const sources = "u"; // Replace with your image URL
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
  const onPressBack = () => {
    navigation.goBack("");
  };
  const _renderItem = useCallback(
    ({ item, index }) => {

      return (
        <ViewShot ref={ref}>
          <MediaItem
            item={item}
            reg_no={redux_data?.students_details?.student_details[0]?.id}
            index={index}
            db_name={redux_data?.students_details?.db_name?.split(".")[0]}
            onLikeMedia={() => {
              LikeMedia(item.id);
            }}
            onRemoveLikeMedia={() => {
              RemoveLikeMedia(
                item.my_fav_media.filter(
                  (e) =>
                    e.reg_no ==
                    redux_data?.students_details?.student_details[0]?.id
                )
              );
            }}
            onShareImage={() => {
              shareImage(
                Constants.IMAGE_NODE_URL +
                redux_data?.students_details?.db_name?.split(".")[0] +
                "/Website/Events/Website/" + item?.event_id + '_' + heading?.replaceAll(/\s+/g, "") + '/' +
                item.media_name
              );
            }}
            heading={heading?.replaceAll(/\s+/g, "")}
            onRequestStoragePermission={requestStoragePermission}
          />
        </ViewShot>
      );
    },
    [liked]
  );
  const filter_data = (data, e = 0) => {
    if (e == 3) {
      return data?.flatMap((item) => {
        const event_id = item.id;
        return item.event_media
          .filter((medias) =>
            medias.my_fav_media?.some(
              (fav) =>
                fav.reg_no ==
                redux_data?.students_details?.student_details[0]?.reg_no
            )
          )
          ?.map((media) => ({
            id: media.id,
            event_id,
            media_name: media.media_name,
            media_type: media.media_type,
            my_fav_media: [
              media.my_fav_media?.find(
                (fav) =>
                  fav.reg_no ==
                  redux_data?.students_details?.student_details[0]?.reg_no
              ),
            ], // Return the matching object
          }));
      });
    } else {
      return data?.filter((item) => {
        const hasMediaType1 = item?.event_media?.some(
          (e) => e?.media_type == 1
        );
        return hasMediaType1;
      });
    }
  };
  const _get_data = async () => {
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };

    let bodyContent = JSON.stringify({
      session_data: {
        db_name: redux_data?.students_details?.db_name?.split(".")[0],
        session_year:
          redux_data?.students_details?.session_resp[0]?.session_year,
      },
      app: 1,
    });

    let response = await fetch(Constants.API_NODE_URL + "get-event-gallery", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    });
    let data = await response.json();

    if (media_type != 3) {
      const event_filter_data = data?.rows?.filter((e) => e.id == event_id);
      const filter_response = filter_data(event_filter_data);
      const original_data = filter_response.map((item) => {
        return item?.event_media?.filter((e) => e.media_type == media_type);
      });
      setMediaData(original_data[0]);
    } else {
      setMediaData(filter_data(data?.rows, 3));
    }
  };
  useEffect(() => {
    _get_data();
  }, [duration]);
  // console.warn(mediaData);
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
          <FlatList
            data={mediaData}
            renderItem={_renderItem}
            pagingEnabled
            horizontal
            showsHorizontalScrollIndicator={false}
          />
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

export default ShowImage;

// import React, { useState, useRef } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Image,
//   FlatList,
//   Modal,
//   Button,
//   Dimensions,
// } from "react-native";
// import Constants from "../common/Constants";

// const ImageGallery = ({ images, selectedIndex, onClose }) => {
//   return (
//     <Modal visible={true} transparent={true}>
//       {/* ImageViewer */}
//       {/* Add your image viewer code here, you can use react-native-image-zoom-viewer or create your custom viewer */}
//       <View style={{ flex: 1, backgroundColor: "black" }}>
//         <Image
//           source={{
//             uri:
// Constants.IMAGE_NODE_URL +
// "testing/Events/" +
// images[selectedIndex].media_name,
//           }}
//           style={{ flex: 1 }}
//         />
//         <View
//           style={{
//             flexDirection: "row",
//             justifyContent: "space-between",
//             paddingHorizontal: 16,
//           }}
//         >
//           <TouchableOpacity>
//             <Text style={{ color: "white", marginVertical: 16 }}>Like</Text>
//           </TouchableOpacity>
//           <TouchableOpacity>
//             <Text style={{ color: "white", marginVertical: 16 }}>Share</Text>
//           </TouchableOpacity>
//           <TouchableOpacity>
//             <Text style={{ color: "white", marginVertical: 16 }}>Download</Text>
//           </TouchableOpacity>
//         </View>
//         <TouchableOpacity
//           onPress={onClose}
//           style={{ position: "absolute", top: 16, right: 16 }}
//         >
//           <Text style={{ color: "white" }}>Close</Text>
//         </TouchableOpacity>
//       </View>
//     </Modal>
//   );
// };

// const ShowImage = () => {
//   const [selectedImageIndex, setSelectedImageIndex] = useState(null);

//   const data = [
//     {
//       createdAt: "2023-09-21T09:30:15.058Z",
//       event_id: 4,
//       id: 91,
//       media_name: "64db542d40544418a3b2ab57PdmaPq.png",
//       media_type: 1,
//       my_fav_media: [[Object], [Object]],
//       updatedAt: "2023-09-21T09:30:15.058Z",
//     },
//     {
//       createdAt: "2023-09-21T09:30:15.058Z",
//       event_id: 4,
//       id: 90,
//       media_name: "64edcf0b3abdd794e44e5277.png",
//       media_type: 1,
//       my_fav_media: [[Object]],
//       updatedAt: "2023-09-21T09:30:15.058Z",
//     },
//     {
//       createdAt: "2023-09-21T09:30:15.058Z",
//       event_id: 4,
//       id: 87,
//       media_name: "2868.png",
//       media_type: 1,
//       my_fav_media: [[Object]],
//       updatedAt: "2023-09-21T09:30:15.058Z",
//     },
//     {
//       createdAt: "2023-09-21T09:30:15.058Z",
//       event_id: 4,
//       id: 88,
//       media_name: "IMG-20230706-WA0000.jpg",
//       media_type: 1,
//       my_fav_media: [[Object]],
//       updatedAt: "2023-09-21T09:30:15.058Z",
//     },
//     {
//       createdAt: "2023-09-21T09:30:15.058Z",
//       event_id: 4,
//       id: 82,
//       media_name: "64ef3acdee20f6e5570f80be(1).png",
//       media_type: 1,
//       my_fav_media: [],
//       updatedAt: "2023-09-21T09:30:15.058Z",
//     },
//     {
//       createdAt: "2023-09-21T09:30:15.058Z",
//       event_id: 4,
//       id: 89,
//       media_name: "64edcf0b3abdd794e44e5277(1).png",
//       media_type: 1,
//       my_fav_media: [],
//       updatedAt: "2023-09-21T09:30:15.058Z",
//     },
//     {
//       createdAt: "2023-09-21T09:30:15.058Z",
//       event_id: 4,
//       id: 83,
//       media_name: "64ef3acdee20f6e5570f80be.png",
//       media_type: 1,
//       my_fav_media: [],
//       updatedAt: "2023-09-21T09:30:15.058Z",
//     },
//     {
//       createdAt: "2023-09-21T09:30:15.058Z",
//       event_id: 4,
//       id: 85,
//       media_name: "user.png",
//       media_type: 1,
//       my_fav_media: [],
//       updatedAt: "2023-09-21T09:30:15.058Z",
//     },
//     {
//       createdAt: "2023-09-21T09:30:15.058Z",
//       event_id: 4,
//       id: 81,
//       media_name: "64ef3acdee20f6e5570f80be(2).png",
//       media_type: 1,
//       my_fav_media: [],
//       updatedAt: "2023-09-21T09:30:15.058Z",
//     },
//     {
//       createdAt: "2023-09-21T09:30:15.058Z",
//       event_id: 4,
//       id: 84,
//       media_name: "64ef3930ee20f6e5570f80b9.png",
//       media_type: 1,
//       my_fav_media: [],
//       updatedAt: "2023-09-21T09:30:15.058Z",
//     },
//     {
//       createdAt: "2023-09-21T09:30:15.058Z",
//       event_id: 4,
//       id: 92,
//       media_name: "Frame11.png",
//       media_type: 1,
//       my_fav_media: [],
//       updatedAt: "2023-09-21T09:30:15.058Z",
//     },
//     {
//       createdAt: "2023-09-21T09:30:15.058Z",
//       event_id: 4,
//       id: 86,
//       media_name: "dummy.png",
//       media_type: 1,
//       my_fav_media: [],
//       updatedAt: "2023-09-21T09:30:15.058Z",
//     },
//   ];

//   const openImageViewer = (index) => {
//     setSelectedImageIndex(index);
//   };

//   const closeImageViewer = () => {
//     setSelectedImageIndex(null);
//   };
//   const renderItem = ({ item, index }) => {
//     return (
//       <TouchableOpacity onPress={() => openImageViewer(index)}>
//         <Image
//           source={{
//             uri: Constants.IMAGE_NODE_URL + "testing/Events/" + item.media_name,
//           }}
//           style={{ width: Dimensions.get('window').width, height: "100%"}}
//         />
//       </TouchableOpacity>
//     );
//   };
// const scrollToIndex = (index) => {
//   flatListRef.current.scrollToIndex({ index, animated: true });
// };
// const flatListRef = useRef(null);
//   return (
//     <View style={{ flex: 1 }}>
//       <Button title="Scroll to Index 5" onPress={() => scrollToIndex(5)} />
//       <FlatList
//         pagingEnabled
//         data={data}
//         renderItem={renderItem}
// ref={flatListRef}
// keyExtractor={(item) => item.id.toString()}
//         horizontal
//       />
//       {selectedImageIndex !== null && (
//         <ImageGallery
//           images={data}
//           selectedIndex={selectedImageIndex}
//           onClose={closeImageViewer}
//         />
//       )}
//     </View>
//   );
// };

// export default ShowImage;
