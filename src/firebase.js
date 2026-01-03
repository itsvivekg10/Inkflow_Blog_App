import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyCxOJ6-X0yicAFSV1VFL36t4XrO060TvQo",
  authDomain: "blogapp-7e887.firebaseapp.com",
  projectId: "blogapp-7e887",
  storageBucket: "blogapp-7e887.firebasestorage.app",
  messagingSenderId: "98020067656",
  appId: "1:98020067656:web:e4f175f897424c4940cb7d"
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);
