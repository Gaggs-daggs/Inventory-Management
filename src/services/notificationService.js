// Notification Service
// This service allows components to trigger notifications from anywhere in the app

class NotificationService {
  static addNotification(type, title, message, action = null) {
    console.log('🔧 NotificationService.addNotification called:', { type, title, message });
    console.log('🌐 window.addNotification exists:', typeof window.addNotification);
    // Use the global function exposed by App.jsx
    if (window.addNotification) {
      window.addNotification(type, title, message, action);
    } else {
      console.error('❌ window.addNotification is not available');
    }
  }

  // Convenience methods for different notification types
  static success(title, message, action = null) {
    this.addNotification('success', title, message, action);
  }

  static warning(title, message, action = null) {
    this.addNotification('warning', title, message, action);
  }

  static error(title, message, action = null) {
    this.addNotification('error', title, message, action);
  }

  static info(title, message, action = null) {
    this.addNotification('info', title, message, action);
  }

  // Predefined notifications for common actions
  static studentCreated(studentName) {
    this.success(
      'Student Created',
      `${studentName} has been successfully added to the system`,
      () => window.location.hash = '#students'
    );
  }

  static staffCreated(staffName) {
    this.success(
      'Staff Member Added',
      `${staffName} has been added to the staff directory`,
      () => window.location.hash = '#lenders'
    );
  }

  static lenderCreated(lenderName) {
    this.success(
      'Lender Added',
      `${lenderName} has been added as a lending staff member`,
      () => window.location.hash = '#lenders'
    );
  }

  static productCreated(productName) {
    this.success(
      'Product Added',
      `${productName} has been added to inventory`,
      () => window.location.hash = '#products'
    );
  }

  static orderCreated(orderNumber) {
    this.success(
      'Order Placed',
      `Order #${orderNumber} has been successfully created`,
      () => window.location.hash = '#orders'
    );
  }

  static invoiceCreated(invoiceNumber) {
    this.success(
      'Invoice Generated',
      `Invoice #${invoiceNumber} has been created`,
      () => window.location.hash = '#invoicing'
    );
  }

  static lowStock(productName, quantity) {
    this.warning(
      'Low Stock Alert',
      `${productName} has only ${quantity} units remaining`,
      () => window.location.hash = '#products'
    );
  }

  static orderDelayed(orderNumber) {
    this.warning(
      'Order Delayed',
      `Order #${orderNumber} delivery has been delayed`,
      () => window.location.hash = '#orders'
    );
  }

  static orderOverdue(orderNumber, studentName) {
    this.warning(
      'Order Overdue',
      `Order #${orderNumber} by ${studentName} is now overdue`,
      () => window.location.hash = '#orders'
    );
  }

  static overdueEmailSent(orderNumber, recipient) {
    this.info(
      'Overdue Notice Sent',
      `Overdue notification sent for Order #${orderNumber} to ${recipient}`,
      () => window.location.hash = '#orders'
    );
  }

  static bulkOverdueProcessed(count) {
    this.success(
      'Overdue Processing Complete',
      `${count} overdue orders processed and notifications sent`,
      () => window.location.hash = '#orders'
    );
  }

  static systemError(errorMessage) {
    this.error(
      'System Error',
      errorMessage,
      () => window.location.hash = '#settings'
    );
  }

  static bulkDeleteCompleted(type, count) {
    this.success(
      'Bulk Delete Completed',
      `Successfully deleted ${count} ${type}`,
      null
    );
  }

  static bulkDeleteFailed(type, count) {
    this.error(
      'Bulk Delete Failed',
      `Failed to delete ${count} ${type}. Please try again.`,
      null
    );
  }
}

export default NotificationService;
