"use client";

import { useState, useCallback, ReactNode, createContext, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from "lucide-react";

type NotificationType = "success" | "error" | "warning" | "info";

interface Notification {
  id: string;
  type: NotificationType;
  title?: string;
  message: string;
  duration?: number;
  dismissible?: boolean;
}

// Global store for notifications
let globalNotifications: Notification[] = [];
let globalListeners: ((notifications: Notification[]) => void)[] = [];

function notifyGlobal(notification: Omit<Notification, "id">) {
  const id = Math.random().toString(36).substring(2, 9);
  const newNotification = { ...notification, id };
  globalNotifications = [...globalNotifications, newNotification];
  globalListeners.forEach((listener) => listener(globalNotifications));

  if (notification.duration !== 0) {
    setTimeout(() => {
      globalNotifications = globalNotifications.filter((n) => n.id !== id);
      globalListeners.forEach((listener) => listener(globalNotifications));
    }, notification.duration ?? 5000);
  }
}

function dismissGlobal(id: string) {
  globalNotifications = globalNotifications.filter((n) => n.id !== id);
  globalListeners.forEach((listener) => listener(globalNotifications));
}

function subscribeGlobal(listener: (notifications: Notification[]) => void) {
  globalListeners.push(listener);
  return () => {
    globalListeners = globalListeners.filter((l) => l !== listener);
  };
}

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

const colors = {
  success: "bg-green-500/20 border-green-500/30 text-green-400",
  error: "bg-red-500/20 border-red-500/30 text-red-400",
  warning: "bg-yellow-500/20 border-yellow-500/30 text-yellow-400",
  info: "bg-blue-500/20 border-blue-500/30 text-blue-400",
};

const iconColors = {
  success: "text-green-400",
  error: "text-red-400",
  warning: "text-yellow-400",
  info: "text-blue-400",
};

function NotificationItem({ notification, onDismiss }: { notification: Notification; onDismiss: (id: string) => void }) {
  const Icon = icons[notification.type];

  return (
    <motion.div
      className={`flex items-start gap-3 p-4 rounded-xl border ${colors[notification.type]} backdrop-blur-sm`}
      style={{
        background: "rgba(23, 23, 23, 0.9)",
        border: "1px solid",
      }}
      initial={{ opacity: 0, x: 100, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.95 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
    >
      <div className={`flex-shrink-0 h-5 w-5 ${iconColors[notification.type]}`} aria-hidden="true">
        <Icon />
      </div>
      <div className="flex-1 min-w-0">
        {notification.title && (
          <p className="font-medium text-sm" style={{ color: "var(--text-primary)" }}>
            {notification.title}
          </p>
        )}
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          {notification.message}
        </p>
      </div>
      {notification.dismissible !== false && (
        <motion.button
          onClick={() => onDismiss(notification.id)}
          className="flex-shrink-0 p-1 rounded-lg transition-colors"
          style={{ color: "var(--text-muted)" }}
          whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </motion.div>
  );
}

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(globalNotifications);

  // Subscribe to global store
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const unsubscribe = useCallback(() => subscribeGlobal(setNotifications), []);

  return (
    <>
      {children}
      <AnimatePresence>
        {notifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} onDismiss={dismissGlobal} />
        ))}
      </AnimatePresence>
    </>
  );
}

export function useNotify() {
  return { notify: notifyGlobal, dismiss: dismissGlobal };
}

export function NotificationsContainer() {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none" />
  );
}