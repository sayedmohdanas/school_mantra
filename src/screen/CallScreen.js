// CallScreen.js

import React, { useEffect, useRef } from 'react';
import { View } from 'react-native';
// import Peer from 'react-native-peerjs';
// import { RTCView, mediaDevices } from 'react-native-webrtc';

const CallScreen = ({ route }) => {
//   const { peerId } = route.params;
//   const localStream = useRef(null);
//   const peer = useRef(null);
//   const remoteStream = useRef(null);
// console.log(peerId);
//   useEffect(() => {
//     const startVideoCall = async () => {
//       const stream = await mediaDevices.getUserMedia({ video: true, audio: true });

//       localStream.current = stream;

//       // Corrected host and path configurations
//       const peerServer = new Peer(undefined,{        
//         host: '192.168.29.237', 
//         port: 9000,
//         path: "/test", // Use the same path here
//         secure: false,
//         config: {
//           iceServers: [
//             {
//               urls: [
//                 'stun:stun1.l.google.com:19302',
//                 'stun:stun2.l.google.com:19302',
//               ],
//             },
//           ],
//         },
//       });
  
//       peerServer.on('error', (err) =>
//         console.log('Peer server error', err),
//       );
  
//     };

//     startVideoCall();

//     return () => {
//       if (localStream.current) {
//         localStream.current.release();
//       }
//     };
//   }, [peerId]);

  return (
    <>
     {/* <View>
       <RTCView streamURL={localStream.current?.toURL()} style={{ height:400,width:400 }} />
       <RTCView streamURL={remoteStream.current?.toURL()} style={{ height:400,width:400 }} />
     </View> */}
    </>
  );
};

export default CallScreen;
