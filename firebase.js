const firebaseConfig = {
    apiKey: "AIzaSyCD_RCb17q1WE5jokIovvsf_M7wJEmOR6k",
    authDomain: "alfadi-and-albatol.firebaseapp.com",
    projectId: "alfadi-and-albatol",
    storageBucket: "alfadi-and-albatol.firebasestorage.app",
    messagingSenderId: "9045276716",
    appId: "1:9045276716:web:9e453965ed9d54fb233989",
    measurementId: "G-RGH480GR6D"
  };

  // Initialize Firebase
 firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();
const storage = firebase.storage();