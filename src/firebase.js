import firebase from 'firebase/compat/app';
import 'firebase/compat/auth'; 

export const auth = firebase.initializeApp({
    apiKey: "AIzaSyAYK6NRFpLF2Z40dKRNopZIQ9FhsggeZ7M",
    authDomain: "talkhub-40d9f.firebaseapp.com",
    projectId: "talkhub-40d9f",
    storageBucket: "talkhub-40d9f.appspot.com",
    messagingSenderId: "448130740355",
    appId: "1:448130740355:web:0616b158fdb5b636ccabb6"
}).auth();