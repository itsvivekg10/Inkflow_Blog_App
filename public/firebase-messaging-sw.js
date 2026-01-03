importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCxOJ6-X0yicAFSV1VFL36t4XrO060TvQo",
  authDomain: "blogapp-7e887.firebaseapp.com",
  projectId: "blogapp-7e887",
  messagingSenderId: "98020067656",
  appId: "1:98020067656:web:e4f175f897424c4940cb7d"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  self.registration.showNotification(
    payload.notification.title,
    { body: payload.notification.body }
  );
});
