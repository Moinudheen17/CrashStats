import React, { useState, useEffect } from 'react';
import { 
  getNotifications, 
  markNotificationAsRead, 
  markAllNotificationsAsRead,
  deleteNotification,
  clearAllNotifications,
  getUnreadCount
} from '../utils/notificationUtils';
import theme from '../styles/theme';

function NotificationCenter({ isOpen, onClose }) {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Load notifications when component mounts or when isOpen changes
  useEffect(() => {
    if (isOpen) {
      loadNotifications();
    }
  }, [isOpen]);

  const loadNotifications = () => {
    const notifs = getNotifications();
    setNotifications(notifs);
    setUnreadCount(getUnreadCount());
  };

  const handleMarkAsRead = (id) => {
    markNotificationAsRead(id);
    loadNotifications();
  };

  const handleMarkAllAsRead = () => {
    markAllNotificationsAsRead();
    loadNotifications();
  };

  const handleDelete = (id) => {
    deleteNotification(id);
    loadNotifications();
  };

  const handleClearAll = () => {
    clearAllNotifications();
    loadNotifications();
  };

  // Format timestamp to a readable format
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  // Get icon based on notification type
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return '✅';
      case 'warning':
        return '⚠️';
      case 'error':
        return '❌';
      case 'info':
      default:
        return 'ℹ️';
    }
  };

  if (!isOpen) return null;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.container} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h3 style={styles.title}>Notifications</h3>
          <button style={styles.closeButton} onClick={onClose}>×</button>
        </div>
        
        <div style={styles.actions}>
          <button 
            style={styles.actionButton} 
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
          >
            Mark all as read
          </button>
          <button 
            style={styles.actionButton} 
            onClick={handleClearAll}
            disabled={notifications.length === 0}
          >
            Clear all
          </button>
        </div>
        
        <div style={styles.notificationList}>
          {notifications.length === 0 ? (
            <div style={styles.emptyState}>
              <p style={styles.emptyStateText}>No notifications</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div 
                key={notification.id} 
                style={{
                  ...styles.notificationItem,
                  ...(notification.read ? {} : styles.unreadNotification)
                }}
              >
                <div style={styles.notificationIcon}>
                  {getNotificationIcon(notification.type)}
                </div>
                <div style={styles.notificationContent}>
                  <h4 style={styles.notificationTitle}>{notification.title}</h4>
                  <p style={styles.notificationMessage}>{notification.message}</p>
                  <p style={styles.notificationTime}>{formatTime(notification.timestamp)}</p>
                </div>
                <div style={styles.notificationActions}>
                  {!notification.read && (
                    <button 
                      style={styles.notificationButton}
                      onClick={() => handleMarkAsRead(notification.id)}
                      title="Mark as read"
                    >
                      ✓
                    </button>
                  )}
                  <button 
                    style={{...styles.notificationButton, ...styles.deleteButton}}
                    onClick={() => handleDelete(notification.id)}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  container: {
    width: '90%',
    maxWidth: '500px',
    maxHeight: '80vh',
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.large,
    boxShadow: theme.shadows.large,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  header: {
    padding: '16px 20px',
    borderBottom: `1px solid ${theme.colors.border}`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    margin: 0,
    fontSize: '18px',
    fontWeight: 600,
    color: theme.colors.text.primary,
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: '24px',
    color: theme.colors.text.secondary,
    cursor: 'pointer',
    padding: '0 8px',
    '&:hover': {
      color: theme.colors.text.primary,
    },
  },
  actions: {
    padding: '12px 20px',
    borderBottom: `1px solid ${theme.colors.border}`,
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
  },
  actionButton: {
    background: 'none',
    border: 'none',
    fontSize: '14px',
    color: theme.colors.primary,
    cursor: 'pointer',
    padding: '6px 12px',
    borderRadius: theme.borderRadius.small,
    '&:hover': {
      backgroundColor: 'rgba(63, 81, 181, 0.08)',
    },
    '&:disabled': {
      color: theme.colors.text.disabled,
      cursor: 'default',
      '&:hover': {
        backgroundColor: 'transparent',
      },
    },
  },
  notificationList: {
    overflowY: 'auto',
    flex: 1,
    padding: '8px 0',
  },
  notificationItem: {
    padding: '16px 20px',
    borderBottom: `1px solid ${theme.colors.border}`,
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
    transition: 'background-color 0.2s',
    '&:hover': {
      backgroundColor: 'rgba(0, 0, 0, 0.02)',
    },
  },
  unreadNotification: {
    backgroundColor: 'rgba(63, 81, 181, 0.05)',
    '&:hover': {
      backgroundColor: 'rgba(63, 81, 181, 0.08)',
    },
  },
  notificationIcon: {
    fontSize: '20px',
    marginTop: '2px',
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    margin: '0 0 4px 0',
    fontSize: '16px',
    fontWeight: 600,
    color: theme.colors.text.primary,
  },
  notificationMessage: {
    margin: '0 0 8px 0',
    fontSize: '14px',
    color: theme.colors.text.secondary,
    lineHeight: 1.4,
  },
  notificationTime: {
    margin: 0,
    fontSize: '12px',
    color: theme.colors.text.disabled,
  },
  notificationActions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  notificationButton: {
    background: 'none',
    border: 'none',
    fontSize: '14px',
    color: theme.colors.primary,
    cursor: 'pointer',
    padding: '4px 8px',
    borderRadius: theme.borderRadius.small,
    '&:hover': {
      backgroundColor: 'rgba(63, 81, 181, 0.08)',
    },
  },
  deleteButton: {
    color: theme.colors.error,
    '&:hover': {
      backgroundColor: 'rgba(244, 67, 54, 0.08)',
    },
  },
  emptyState: {
    padding: '40px 20px',
    textAlign: 'center',
  },
  emptyStateText: {
    fontSize: '16px',
    color: theme.colors.text.secondary,
  },
};

export default NotificationCenter;
