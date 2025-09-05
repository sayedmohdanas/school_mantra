import { Alert, BackHandler, Linking, Platform, Share } from 'react-native';
import Constants, { debugLog } from './Constants';
import NetInfo from "@react-native-community/netinfo";



export function rateApp() {
    const rate_url = Platform.OS === 'ios' ? Constants.IOS_RATE_URL : Constants.ANDROID_RATE_URL;
    Linking.canOpenURL(rate_url).then(supported => {
        supported && Linking.openURL(rate_url);
    }, (err) => console.log(err));
}

export function openUrl(url) {
    Linking.canOpenURL(url).then(supported => {
        supported && Linking.openURL(url);
    }, (err) => console.log(err));
}

export function moreApps() {
    const moreAppsUrl = Platform.OS === 'ios' ? Constants.IOS_MORE_APPS_URL : Constants.ANDROID_MORE_APPS_URL;
    Linking.canOpenURL(moreAppsUrl).then(supported => {
        supported && Linking.openURL(moreAppsUrl);
    }, (err) => console.log(err));
}

export function share() {
    Share.share({ title: Constants.APP_NAME, message: Constants.SHARE_MESSAGE })
        .then(({ action, activityType }) => {
            console.log(action == Share.sharedAction, activityType);
        });
}

export function shareViaWhatsapp(text) {
    const url = `whatsapp://send?text=${text}`
    Linking.canOpenURL(url).then(supported => {
        supported && Linking.openURL(url);
    }, (err) => console.log(err));
}

export const exitAlert = () => {
    Alert.alert(
        'Confirm exit',
        'Do you want to quit the app?',
        [
            { text: 'Rate App', onPress: () => rateApp() },
            {
                text: 'Cancel',
                onPress: () => console.log('Cancel Pressed'),
                style: 'cancel',
            },
            { text: 'Yes', onPress: () => BackHandler.exitApp() },
        ],
        { cancelable: false },
    );
};

export function abbreviateNumber(value) {
    let suffixes = ["", "k", "m", "b", "t"];
    let suffixNum = Math.floor(("" + value).length / 3);
    let shortValue = parseFloat((suffixNum !== 0 ? (value / Math.pow(1000, suffixNum)) : value).toPrecision(2));
    if (shortValue % 1 !== 0) {
        shortValue = shortValue.toFixed(1);
    }
    return shortValue + suffixes[suffixNum];
}
export function isValidEmail(email) {
    let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;


    return reg.test(email);
}

// export function show_rate_dialog() {
//     if (Platform.OS === 'ios'){
//         if (StoreReview.isAvailable) {
//             StoreReview.requestReview();
//         }
//     }else{
//         Alert.alert(
//             'Rate app',
//             'Would you like to rate our application.',
//             [
//                 {
//                     text: 'Ask me later',
//                     onPress: () => console.log('Ask me later pressed')
//                 },
//                 {
//                     text: 'Cancel',
//                     onPress: () => console.log('Cancel Pressed'),
//                     style: 'cancel'
//                 },
//                 { text: 'OK', onPress: () => {
//                         setPrefs(Prefs.KEY_RATE, '1').then(()=>rateApp())
//                     } }
//             ],
//             { cancelable: false }
//         );
//     }
// }
export const phoneCall = phone => {
    let phoneNumber = phone;
    phoneNumber = `tel:${phone}`
    Linking.openURL(phoneNumber).catch((err) => console.error('An error occurred', err));
}

export const sendEmail = async (e, s, b) => {
    let email = e;
    let subject = s;
    let body = b;
    try {
        return await Linking.openURL(`mailto:${email}?subject=${subject}&body=${body}`);
    } catch (err) {
        return console.error('An error occurred', err);
    }
}

export const NetworkUtils = async () => {
    const response = await NetInfo.fetch();
    return response;
}
export function getSubjectName(number) {
    let subject;
  
    switch (number) {
      case 0:
        subject = "Mathematics";
        break;
      case 1:
        subject = "Science";
        break;
      case 2:
        subject = "History";
        break;
      case 3:
        subject = "English";
        break;
      case 4:
        subject = "Computer";
        break;
        case 5:
        subject = "Geography";
        break;
        case 6:
        subject = "GK";
        break;
        case 7:
        subject = "Civics";
        break;
      default:
        subject = "Unknown";
    }
  
    return subject;
  }
  