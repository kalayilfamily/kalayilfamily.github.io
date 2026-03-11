
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-analytics.js";



const firebaseConfig = {
    apiKey: "AIzaSyDwcoZVtAe4TZV0JOWBNGZt2-BGMtPhvCE",
    authDomain: "kalayil-family.firebaseapp.com",
    projectId: "kalayil-family",
    storageBucket: "kalayil-family.firebasestorage.app",
    messagingSenderId: "868613441158",
    appId: "1:868613441158:web:d8bfd245da2dc20c7b3307",
    measurementId: "G-B5TM19SVVC"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
