import { createContext, useEffect, useState } from "react";

export const notificationContext = createContext();

export default function NotificationProvider(props) {
  const [notification, setNotification] = useState({
    type: null,
    message: null,
  });

  useEffect(() => {
    if (!notification.message) return;
    const timer = window.setTimeout(() => {
      setNotification({
        type: null,
        message: null,
      });
    }, 5000);

    return () => {
      clearTimeout(timer);
    };
  }, [notification]);

  function showSuccess(message) {
    setNotification({
      type: "success",
      message,
    });
  }
  function showError(message) {
    setNotification({
      type: "error",
      message,
    });
  }
  return (
    <notificationContext.Provider
      value={{ notification, showSuccess, showError }}
    >
      {props.children}
    </notificationContext.Provider>
  );
}
