import React, { useState, useEffect } from 'react';
import { getUnreadCount } from '../utils/notificationUtils';
import theme from '../styles/theme';

function NotificationBell({ onClick }) {
  const [unreadCount, setUnreadCount] = useState(0);

  // Check for unread notifications when component mounts and every minute
  useEffect(() => {
    const updateUnreadCount = () => {
      setUnreadCount(getUnreadCount());
    };

    // Update immediately
    updateUnreadCount();

    // Set up interval to check for new notifications
    const intervalId = setInterval(updateUnreadCount, 60000);

    // Clean up interval on unmount
    return () => clearInterval(intervalId);
  }, []);

  return (
    <button style={styles.bellContainer} onClick={onClick}>
      <div style={styles.bell}>
        🔔
      </div>
      {unreadCount > 0 && (
        <div style={styles.badge}>
          {unreadCount > 9 ? '9+' : unreadCount}
        </div>
      )}
    </button>
  );
}

const styles = {
  bellContainer: {
    position: 'relative',
    background: 'none',
    border: 'none',
    padding: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '8px',
  },
  bell: {
    fontSize: '20px',
    color: 'white',
  },
  badge: {
    position: 'absolute',
    top: '0',
    right: '0',
    backgroundColor: theme.colors.error,
    color: 'white',
    fontSize: '10px',
    fontWeight: 'bold',
    minWidth: '16px',
    height: '16px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 4px',
  },
};

export default NotificationBell;
