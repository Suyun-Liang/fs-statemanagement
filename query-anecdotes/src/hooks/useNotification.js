import { useContext } from "react";
import { notificationContext } from "../NotificationContext";

function useNotification() {
  const context = useContext(notificationContext);

  if (context === undefined) {
    throw new Error(
      "useNotification must be used within a NotificationProvider",
    );
  }

  return context;
}

export default useNotification;
