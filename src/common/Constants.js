const DEBUG = true;
const SHOW_ADS = true;

const DATABASE_NAME = 'quiz_master.db';
const RN_CODEBASE_VERSION = '1.1.1';

const IOS_AD_APP_ID = 'ca-app-pub-7445712351150990~7705963653';
const IOS_AD_BANNER = DEBUG
  ? 'ca-app-pub-3940256099942544/6300978111'
  : 'ca-app-pub-7445712351150990/5079800311';
const IOS_AD_FULLPAGE = DEBUG
  ? 'ca-app-pub-3940256099942544/1033173712'
  : 'ca-app-pub-7445712351150990/1140555305';
const IOS_AD_REWARD = DEBUG
  ? 'ca-app-pub-3940256099942544/5224354917'
  : 'ca-app-pub-7445712351150990/8045461731';

const ANDROID_AD_APP_ID = 'ca-app-pub-7445712351150990~2353015882';
const ANDROID_AD_BANNER = DEBUG
  ? 'ca-app-pub-3940256099942544/6300978111'
  : 'ca-app-pub-7445712351150990/7413770874';
const ANDROID_AD_FULLPAGE = DEBUG
  ? 'ca-app-pub-3940256099942544/1033173712'
  : 'ca-app-pub-7445712351150990/3958290334';
const ANDROID_AD_REWARD = DEBUG
  ? 'ca-app-pub-3940256099942544/5224354917'
  : 'ca-app-pub-7445712351150990/8444276355';
// http://192.168.29.136:8080/api/
//http://35.159.9.64:5512/api/
// const API_BASE_URL = 'https://demoapps.in/';
// export const API_BASE_URL = 'http://35.159.9.64:5500/v1/'
export const API_BASE_URL = 'http://192.168.29.46:5500/v1/'
// export const API_BASE_URL = 'http://schoolmantra.in:5500/v1/'

// export const API_BASE_URL = 'http://192.168.29.46:5500/v1/'

export const API_QUIZ_URL = "http://35.159.9.64:5512/api/"

// 'http://192.168.29.136:8080/api/';
const API_BASE_URL_PHP = 'https://demoapps.in/school/index.php/';

const APP_NAME = 'GK Trivia';

const APP_LINK = 'http://onelink.to/kidskbc';

const IOS_BUNDLE_ID = 'com.quizup.trivia';

const IOS_APP_ID = '1522928207';
const ANDROID_PACKAGE_NAME = 'com.hichat.quiz.trivia';

const IOS_RATE_URL = 'https://itunes.apple.com/app/id' + IOS_APP_ID;
const ANDROID_RATE_URL =
  'https://play.google.com/store/apps/details?id=' + ANDROID_PACKAGE_NAME;

// const IOS_MORE_APPS_URL = 'itms-apps://itunes.apple.com/in/artist/' + 'syed-rizvi/id1055554860'; //syed rizvi account
const IOS_MORE_APPS_URL =
  'itms-apps://itunes.apple.com/in/artist/' +
  'nexogen-private-limited/id869478131';
const ANDROID_MORE_APPS_URL = 'market://search?q=pub:' + 'CAVERNS+DEN+STUDIOS';

const SHARE_MESSAGE =
  'General knowledge trivia is a very interesting and popular Indian quiz game. Download it for free\nAndroid : ' +
  ANDROID_RATE_URL +
  '\n\niPhone : ' +
  IOS_RATE_URL;
// export const DEBUG = true;
// const API_QUIZ_URL =  "http://35.159.9.64:5500/v1/" = 
const API_NODE_URL = API_BASE_URL
const STUDENT_IMAGE_URL = API_NODE_URL + "files/"
export function getCurrentSession() {
  const today = new Date();
  const currentYear = today.getFullYear();
  const nextYear = currentYear + 1;
  const session = `${currentYear}-${String(nextYear).slice(-2)}`;
  return session;
}

// http://192.168.29.136:5500/v1/
// http://35.159.9.64:5500/v1/
// Google map api key
export const GOOGLE_MAPS_APIKEY = 'AIzaSyAbwv5P-iff_vVB7TpstiQ1RI1kvktza48';
export function Staff_image(db_name, staff_id, pic) {
  return API_NODE_URL + `files/Schools/${db_name}/Staff/St${staff_id}/${pic}`
}
export function Student_image(db_name, pic) {
  return API_NODE_URL + `files/Schools/${db_name}/Students/${pic}`
}
export const monthNamesShort = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];
export function convertToAMPM(time24) {
  // Parse the input time string
  const timeParts = time24?.split(":");
  const hours = parseInt(timeParts[0]);
  const minutes = parseInt(timeParts[1]);
  const seconds = parseInt(timeParts[2]);

  // Determine whether it's AM or PM
  const period = hours < 12 ? "AM" : "PM";

  // Convert to 12-hour format
  const hours12 = hours % 12 || 12; // Handle 0 as 12

  // Format the time with AM/PM
  const time12 = `${hours12}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${period}`;

  return time12;
}

//dsfg52.S1
//wXaioAHf
const IMAGE_NODE_URL = API_NODE_URL + "files/Schools/"

export default {
  DEBUG,
  SHOW_ADS,
  IMAGE_NODE_URL,
  API_NODE_URL,
  DATABASE_NAME,
  RN_CODEBASE_VERSION,
  STUDENT_IMAGE_URL,
  ANDROID_AD_APP_ID,
  ANDROID_AD_BANNER,
  ANDROID_AD_FULLPAGE,
  ANDROID_AD_REWARD,

  IOS_AD_APP_ID,
  IOS_AD_BANNER,
  IOS_AD_FULLPAGE,
  IOS_AD_REWARD,

  IOS_BUNDLE_ID,
  IOS_APP_ID,
  ANDROID_PACKAGE_NAME,

  IOS_RATE_URL,
  ANDROID_RATE_URL,

  IOS_MORE_APPS_URL,
  ANDROID_MORE_APPS_URL,

  APP_NAME,
  APP_LINK,

  SHARE_MESSAGE,

  API_BASE_URL,
  API_BASE_URL_PHP,
};

export function debugLog(...msg) {
  if (DEBUG === true) console.log(...msg);
}
