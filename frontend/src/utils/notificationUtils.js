// Notification utilities for managing and displaying notifications

/**
 * Get notifications from local storage
 * @returns {Array} Array of notification objects
 */
export const getNotifications = () => {
  const storedNotifications = localStorage.getItem('notifications');
  return storedNotifications ? JSON.parse(storedNotifications) : [];
};

/**
 * Save notifications to local storage
 * @param {Array} notifications - Array of notification objects
 */
export const saveNotifications = (notifications) => {
  localStorage.setItem('notifications', JSON.stringify(notifications));
};

/**
 * Add a new notification
 * @param {Object} notification - Notification object with title, message, type, and timestamp
 */
export const addNotification = (notification) => {
  const notifications = getNotifications();
  const newNotification = {
    id: Date.now(), // Use timestamp as unique ID
    read: false,
    timestamp: new Date().toISOString(),
    ...notification
  };

  // Add to beginning of array (newest first)
  notifications.unshift(newNotification);

  // Limit to 50 notifications to prevent storage issues
  if (notifications.length > 50) {
    notifications.pop();
  }

  saveNotifications(notifications);
  return newNotification;
};

/**
 * Mark a notification as read
 * @param {Number} id - ID of the notification to mark as read
 */
export const markNotificationAsRead = (id) => {
  const notifications = getNotifications();
  const updatedNotifications = notifications.map(notification =>
    notification.id === id ? { ...notification, read: true } : notification
  );
  saveNotifications(updatedNotifications);
};

/**
 * Mark all notifications as read
 */
export const markAllNotificationsAsRead = () => {
  const notifications = getNotifications();
  const updatedNotifications = notifications.map(notification => ({
    ...notification,
    read: true
  }));
  saveNotifications(updatedNotifications);
};

/**
 * Delete a notification
 * @param {Number} id - ID of the notification to delete
 */
export const deleteNotification = (id) => {
  const notifications = getNotifications();
  const updatedNotifications = notifications.filter(notification => notification.id !== id);
  saveNotifications(updatedNotifications);
};

/**
 * Clear all notifications
 */
export const clearAllNotifications = () => {
  saveNotifications([]);
};

/**
 * Get count of unread notifications
 * @returns {Number} Count of unread notifications
 */
export const getUnreadCount = () => {
  const notifications = getNotifications();
  return notifications.filter(notification => !notification.read).length;
};

/**
 * Create a system notification for a new accident report
 * @param {Object} accident - The accident object that was reported
 */
export const createAccidentReportNotification = (accident) => {
  // Handle case where accident might be just the response message
  if (typeof accident === 'string' || !accident.severity) {
    return addNotification({
      title: 'New Accident Reported',
      message: 'A new accident report has been submitted',
      type: 'info',
      category: 'accident'
    });
  }

  return addNotification({
    title: 'New Accident Reported',
    message: `A ${accident.severity} accident was reported at ${accident.location}`,
    type: 'info',
    relatedId: accident.id,
    category: 'accident',
    details: {
      severity: accident.severity,
      location: accident.location,
      cause: accident.cause,
      weather: accident.weather || 'Unknown',
      vehicleType: accident.vehicleType || 'Unknown'
    }
  });
};

/**
 * Create a system notification for a severe accident
 * @param {Object} accident - The severe accident object
 */
export const createSevereAccidentNotification = (accident) => {
  // Handle case where accident might be just the response message
  if (typeof accident === 'string' || !accident.severity) {
    return addNotification({
      title: 'Severe Accident Alert',
      message: 'A severe accident has been reported',
      type: 'warning',
      category: 'severe-accident'
    });
  }

  return addNotification({
    title: 'Severe Accident Alert',
    message: `A severe accident was reported at ${accident.location}. Cause: ${accident.cause}`,
    type: 'warning',
    relatedId: accident.id,
    category: 'severe-accident',
    details: {
      location: accident.location,
      cause: accident.cause,
      weather: accident.weather || 'Unknown',
      vehicleType: accident.vehicleType || 'Unknown',
      date: accident.date
    }
  });
};

/**
 * Create a system notification for a successful data export
 * @param {String} exportType - The type of export (CSV, PDF)
 */
export const createExportNotification = (exportType) => {
  return addNotification({
    title: 'Export Successful',
    message: `Your data has been successfully exported as ${exportType}`,
    type: 'success',
    category: 'export'
  });
};
