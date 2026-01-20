//const VAPID_PUBLIC_KEY = "BBiF89Dts5tBgfNFh_rhtsgpUjTDw49vOi8cnga02y3qaZfOWti6PQSCNxqZkzBxEGK5FrQLfiF7Y9XV7WtE8Mw";

// export async function enablePushNotifications() {
//   if (!("serviceWorker" in navigator)) {
//     throw new Error("Service workers not supported");
//   }
//   if (!("PushManager" in window)) {
//     throw new Error("Push notifications not supported");
//   }
//   console.log("1")
//   // Register service worker
//   await navigator.serviceWorker.register("/sw.js");
//   console.log("2")
//   // Wait until service worker is active
//   const registration = await navigator.serviceWorker.ready;

//   // Check for existing subscription
//   const existing = await registration.pushManager.getSubscription();
//   if (existing) return existing;

//   // Request notification permission
//   // if (Notification.permission === "denied") {
//   //   throw new Error(
//   //     "Notifications are blocked. Please enable them in browser settings."
//   //   );
//   // }

//   // const permission = await Notification.requestPermission();
//   // if (permission !== "granted") {
//   //   throw new Error("Notification permission denied");
//   // }

//   // Convert VAPID key
//   const vapidKey = urlBase64ToUint8Array(
//     VAPID_PUBLIC_KEY
//   );
//   console.log("3")
//   // Subscribe to push
//   const subscription = await registration.pushManager.subscribe({
//     userVisibleOnly: true,
//     applicationServerKey: new Uint8Array(vapidKey).buffer
//   });
//   console.log("4")
//   // Send subscription to backend
//   await fetch("https://tough-bedbug-crack.ngrok-free.app/netshuffle/api/subscribe", {
//     method: "POST",
//     headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
//     body: JSON.stringify(subscription)
//   });

//   return subscription;
// }

// function urlBase64ToUint8Array(base64String: string): Uint8Array {
//   const padding = "=".repeat((4 - base64String.length % 4) % 4);
//   const base64 = (base64String + padding)
//     .replace(/-/g, "+")
//     .replace(/_/g, "/");
//   const rawData = window.atob(base64);
//   return Uint8Array.from([...rawData].map((c) => c.charCodeAt(0)));
// }


const VAPID_PUBLIC_KEY = "BBiF89Dts5tBgfNFh_rhtsgpUjTDw49vOi8cnga02y3qaZfOWti6PQSCNxqZkzBxEGK5FrQLfiF7Y9XV7WtE8Mw";

export async function enablePushNotifications() {
  if (!("serviceWorker" in navigator)) {
    throw new Error("Service workers not supported");
  }
  if (!("PushManager" in window)) {
    throw new Error("Push notifications not supported");
  }

  console.log("1: Registering service worker");
  const registration = await navigator.serviceWorker.register("/sw.js");

  // Wait until service worker is active
  if (registration.installing) {
    console.log("2: Waiting for service worker to activate...");
    await new Promise<void>((resolve, reject) => {
      const sw = registration.installing!;
      sw.addEventListener("statechange", () => {
        console.log("SW state:", sw.state);
        if (sw.state === "activated") resolve();
        else if (sw.state === "redundant") reject(new Error("Service worker became redundant"));
      });
    });
  }

  // Ensure ready state
  const readyRegistration = await navigator.serviceWorker.ready;
  console.log("3: Service worker ready");

  // Check for existing subscription
  const existing = await readyRegistration.pushManager.getSubscription();
  if (existing) {
    console.log("4: Existing subscription found");
    return existing;
  }

  // Convert VAPID key
  const vapidKey = urlBase64ToUint8Array(VAPID_PUBLIC_KEY);
  console.log("5: Subscribing to push notifications");
  const subscription = await readyRegistration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: vapidKey.buffer as ArrayBuffer
  });


  console.log("6: Sending subscription to backend");
  await fetch("https://tough-bedbug-crack.ngrok-free.app/netshuffle/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
    body: JSON.stringify(subscription),
  });

  console.log("7: Push subscription successful");
  return subscription;
}

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map((c) => c.charCodeAt(0)));
}
