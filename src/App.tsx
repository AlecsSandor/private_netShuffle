import { RouterProvider } from "react-router";
import {useState} from "react";
import router from "./routes";
// import { enablePushNotifications } from "./push";

const VAPID_PUBLIC_KEY = "BBiF89Dts5tBgfNFh_rhtsgpUjTDw49vOi8cnga02y3qaZfOWti6PQSCNxqZkzBxEGK5FrQLfiF7Y9XV7WtE8Mw";

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");

  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map(char => char.charCodeAt(0)));
}

function App() {

  const [status, setStatus] = useState("Not subscribed");

  const subscribe = async () => {
  if (!("Notification" in window)) {
    alert("Push notifications are not supported on this browser.");
    return;
  }

  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    setStatus("Permission denied");
    return;
  }
  
  if (!("serviceWorker" in navigator)) {
    alert("Service workers are not supported on this browser.");
    return;
  }

  const reg = await navigator.serviceWorker.ready;
  console.log("Permission granted");
  const subscription = await reg.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
  });

  await fetch("https://tough-bedbug-crack.ngrok-free.app/netshuffle/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
    body: JSON.stringify(subscription),
  });
  console.log("fesfsfes segrsgdsgdsrr");
  setStatus("Subscribed!");
};
  

  return (
    <>
      {/* App routing */}
      <RouterProvider router={router} />

      {/* Push enable button (temporary / settings UI) */}
      <div
        style={{
          position: "fixed",
          bottom: 16,
          right: 16,
          zIndex: 1000
        }}
      >
        <button onClick={subscribe}>Enable Push</button>
      </div>
    </>
  );
}

export default App;
