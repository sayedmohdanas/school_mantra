// firebaseConfig.js
import { initializeApp } from 'firebase/app';

const firebaseConfig = {
    databaseURL: "https://school-application-62bc7-default-rtdb.firebaseio.com/",
    projectId: "school-application-62bc7", 
};

// Initialize Firebase (Make sure it's only initialized once)
const firebaseApp = initializeApp(firebaseConfig);

export default firebaseApp;
