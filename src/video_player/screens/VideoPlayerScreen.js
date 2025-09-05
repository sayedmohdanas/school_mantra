import Slider from '@react-native-community/slider';
import React, {Component} from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TouchableNativeFeedback,
  TouchableOpacity,
  View,
} from 'react-native';
import Orientation from 'react-native-orientation-locker';
import Icon from 'react-native-vector-icons/FontAwesome5'; // and this
import Ionicons from 'react-native-vector-icons/Ionicons'; // and this
import Video from 'react-native-video'; // alreadyimported this
import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import Colors from '../../common/Colors';
import {debugLog} from '../../common/Constants';
import Header from '../../components/Header';
import {setVideoUrl} from '../../redux_store/actions/indexActionsVideo';
import VideoPlayerRow from '../row/VideoPlayerRow';
const {width} = Dimensions.get('window');
// const samplevideo = require('../../assets/test.mp4');
// const samplevideo = 'https://www.youtube.com/watch?v=Z-pT0XDYvDM'

class VideoPlayerScreen extends Component {
  constructor(p) {
    super(p);
    this.state = {
      currentTime: 0,
      duration: 0.1,
      paused: false,
      overlay: true,
      fullscreen: false,
      isLoading: false,
      isEnd: false,
      repeat: false,
      mute: false,
    };
  }

  lastTap = null;
  handleDoubleTap = (doubleTapCallback, singleTapCallback) => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;
    if (this.lastTap && now - this.lastTap < DOUBLE_PRESS_DELAY) {
      clearTimeout(this.timer);
      doubleTapCallback();
    } else {
      this.lastTap = now;
      this.timer = setTimeout(() => {
        singleTapCallback();
      }, DOUBLE_PRESS_DELAY);
    }
  };

  getTime = t => {
    const digit = n => (n < 10 ? `0${n}` : `${n}`);
    // const t = Math.round(time);
    const sec = digit(Math.floor(t % 60));
    const min = digit(Math.floor((t / 60) % 60));
    const hr = digit(Math.floor((t / 3600) % 60));
    return hr + ':' + min + ':' + sec; // this will convert sec to timer string
    // 33 -> 00:00:33
    // this is done here
    // ok now the theme is good to look
  };

  load = ({duration}) => this.setState({duration, isLoading: false}); // now here the duration is update on load video
  progress = ({currentTime}) => this.setState({currentTime}); // here the current time is upated

  backward = () => {
    this.video.seek(this.state.currentTime - 5);
    clearTimeout(this.overlayTimer);
    this.overlayTimer = setTimeout(() => this.setState({overlay: false}), 5000);
  };
  forward = () => {
    this.video.seek(this.state.currentTime + 5); // here the video is seek to 5 sec forward
    clearTimeout(this.overlayTimer);
    this.overlayTimer = setTimeout(() => this.setState({overlay: false}), 5000);
  };

  onslide = slide => {
    this.video.seek(slide * this.state.duration); // here the upation is maked for video seeking
    clearTimeout(this.overlayTimer);
    this.overlayTimer = setTimeout(() => this.setState({overlay: false}), 5000);
  };

  youtubeSeekLeft = () => {
    const {currentTime} = this.state;
    this.handleDoubleTap(
      () => {
        this.video.seek(currentTime - 5);
      },
      () => {
        this.setState({overlay: true});
        this.overlayTimer = setTimeout(
          () => this.setState({overlay: false}),
          5000,
        );
      },
    );
  };
  youtubeSeekRight = () => {
    const {currentTime} = this.state;
    this.handleDoubleTap(
      () => {
        // this fn is used to detect the double tap first callback
        this.video.seek(currentTime + 5);
      },
      () => {
        this.setState({overlay: true});
        this.overlayTimer = setTimeout(
          () => this.setState({overlay: false}),
          5000,
        );
      },
    );
  };

  fullscreen = () => {
    const {fullscreen} = this.state;
    if (fullscreen) {
      Orientation.lockToPortrait();
    } else {
      Orientation.lockToLandscape();
    }
    this.setState({fullscreen: !fullscreen});
  };

  videoBuffer = isBuffer => {
    console.log(isBuffer);
    //here you could set the isBuffer value to the state and then do something with it
    //such as show a loading icon
  };

  onMute = () => {
    this.setState({mute: !this.state.mute});
  };

  onPressVideo = dataItem => {
    debugLog(dataItem);
    this.props.setVideoUrl(dataItem);
  };

  renderItem = dataItem => {
    return (
      <VideoPlayerRow data_row={dataItem.item} onPress={this.onPressVideo} />
    );
  };

  render = () => {
    const {currentTime, duration, paused, overlay, fullscreen, mute} =
      this.state;
    return (
      <View style={style.container}>
        {fullscreen ? (
          <StatusBar animated={true} backgroundColor="#61dafb" hidden />
        ) : (
          <StatusBar animated={true} backgroundColor={Colors.whiteText} />
        )}
        <Header
          onPressBack={() => {
            this.props.navigation.goBack('');
          }}
          style={{
            height: 35,
            backgroundColor: Colors.whiteText,
            // borderBottomRightRadius: 20,
            // borderBottomLeftRadius: 20,
          }}
        />

        <View style={fullscreen ? style.fullscreenVideo : style.video}>
          <Video
            fullscreen={fullscreen}
            paused={paused} // this will manage the pause and play
            ref={ref => (this.video = ref)}
            source={{uri: this.props.videoUrl.url}}
            style={{...StyleSheet.absoluteFill}}
            resizeMode="contain"
            onLoad={this.load}
            onProgress={this.progress}
            onLoadStart={() => this.setState({isLoading: true})}
            muted={this.state.mute}
            repeat={true}
            onTouchMove={() => this.setState({paused: !paused})}
            volume={100}
            // rate={0.5}
          />

          <View style={[style.overlay]}>
            {this.state.isLoading ? (
              <ActivityIndicator
                size="large"
                color="white"
                style={{alignSelf: 'center', marginTop: '25%'}}
              />
            ) : null}

            {/* now we can remove this not */}
            {overlay ? (
              <View
                style={{
                  ...style.overlaySet,
                  backgroundColor: '#0006',
                  elevation: 10,
                }}>
                <TouchableOpacity
                  onPress={() => this.setState({overlay: !overlay})}
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                  }}>
                  <Pressable
                    onPress={this.backward}
                    android_ripple={{
                      color: 'gray',
                      radius: 50,
                      borderless: false,
                    }}
                    style={[
                      style.icon,
                      {
                        height: 100,
                        width: 100,
                        justifyContent: 'center',
                        alignItems: 'center',
                      },
                    ]}>
                    <Icon name="backward" style={style.icon} />
                  </Pressable>

                  <Pressable
                    onPress={() => this.setState({paused: !paused})}
                    android_ripple={{
                      color: 'gray',
                      radius: 50,
                      borderless: false,
                    }}
                    style={[
                      style.icon,
                      {
                        height: 100,
                        width: 100,
                        justifyContent: 'center',
                        alignItems: 'center',
                      },
                    ]}>
                    <Icon name={paused ? 'play' : 'pause'} style={style.icon} />
                  </Pressable>

                  <Pressable
                    onPress={this.forward}
                    android_ripple={{
                      color: 'gray',
                      radius: 50,
                      borderless: false,
                    }}
                    style={[
                      style.icon,
                      {
                        height: 100,
                        width: 100,
                        justifyContent: 'center',
                        alignItems: 'center',
                      },
                    ]}>
                    <Ionicons name="play-forward" style={style.icon} />
                  </Pressable>
                </TouchableOpacity>

                <View style={style.sliderCont}>
                  <View style={style.timer}>
                    <View
                      style={{
                        flex: 1,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}>
                      <Text style={{color: 'white'}}>
                        {this.getTime(currentTime)}
                      </Text>
                      <Text style={{color: 'white'}}>
                        {this.getTime(duration)}{' '}
                      </Text>
                    </View>

                    <Pressable
                      onPress={this.onMute}
                      android_ripple={{color: 'red', borderless: true}}
                      style={{padding: 20}}>
                      <Ionicons
                        name={
                          mute ? 'volume-mute-outline' : 'volume-high-outline'
                        }
                        style={{fontSize: 20, color: 'white'}}
                      />
                    </Pressable>

                    <Pressable
                      onPress={this.fullscreen}
                      android_ripple={{color: 'red', borderless: true}}
                      style={{padding: 20}}>
                      <Icon
                        name={fullscreen ? 'compress-arrows-alt' : 'compress'}
                        style={{fontSize: 15, color: 'white'}}
                      />
                    </Pressable>
                  </View>

                  <Slider
                    // we want to add some param here
                    maximumTrackTintColor="white"
                    minimumTrackTintColor="white"
                    thumbTintColor="white" // now the slider and the time will work
                    value={currentTime / duration} // slier input is 0 - 1 only so we want to convert sec to 0 - 1
                    onValueChange={this.onslide}
                  />
                </View>
              </View>
            ) : (
              <TouchableOpacity
                onPress={() => this.setState({paused: !paused})}
                style={style.overlaySet}>
                <TouchableNativeFeedback onPress={this.youtubeSeekLeft}>
                  <View style={{flex: 1}} />
                </TouchableNativeFeedback>
                <TouchableNativeFeedback onPress={this.youtubeSeekRight}>
                  <View style={{flex: 1}} />
                </TouchableNativeFeedback>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* <Text style={{ fontSize: 20, textAlign: 'center', marginVertical: 100, color: 'red', fontWeight: 'bold' }}>{'Add your video list here'}</Text> */}
        <View style={{flex: 1}}>
          {fullscreen ? null : (
            <FlatList
              data={this.props.videoPlayerList}
              renderItem={this.renderItem}
            />
          )}
        </View>
      </View>
    );
  };
}

const style = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  overlaySet: {
    flex: 1,
    flexDirection: 'row',
  },
  icon: {
    color: 'white',
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 25,
  },
  sliderCont: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  timer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  video: {width, height: width * 0.6, backgroundColor: 'black'},
  fullscreenVideo: {
    backgroundColor: 'black',
    ...StyleSheet.absoluteFill,
    elevation: 1,
  },
});

const mapStateToProps = state => {
  const common = state.indexReducer;
  const videos = state.indexReducerVideo;

  return {
    videoPlayerList: videos.videoPlayerList,
    videoUrl: videos.videoUrl,
  };
};

const mapDispatchToProps = dispatch => {
  return bindActionCreators(
    {
      setVideoUrl: url => setVideoUrl(url),
    },
    dispatch,
  );
};
export default connect(mapStateToProps, mapDispatchToProps)(VideoPlayerScreen);
