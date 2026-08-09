// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBDxO5OxqASaqa-jcbhLKJasj6VVcQ0_ok",
  authDomain: "taskflow-todo-d93e0.firebaseapp.com",
  databaseURL: "https://taskflow-todo-d93e0-default-rtdb.firebaseio.com",
  projectId: "taskflow-todo-d93e0",
  storageBucket: "taskflow-todo-d93e0.firebasestorage.app",
  messagingSenderId: "941327707545",
  appId: "1:941327707545:web:c9a7887e8d8215dfb73708",
  measurementId: "G-0PWZNXSPBV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);