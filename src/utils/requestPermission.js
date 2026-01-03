import { messaging } from "../firebase";
import { getToken } from "firebase/messaging";

export const requestPermission = async () => {
  const permission = await Notification.requestPermission();
  if (permission !== "granted") return;

  const token = await getToken(messaging, {
    vapidKey: "BC3SFcKtrw7flA7OK3bGO8Htakf7OuLtpX1TN8jL4uY_P_iFyC8dtOn0R0G4CZ7bwOdBdoAREDvDBvSI5eBi8tU"
  });

  console.log("FCM Token:", token);
localStorage.setItem("fcm_token",token)
  await fetch("http://localhost:3000/api/send-notification", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`
    },
    body: JSON.stringify({ token })
  });
};
