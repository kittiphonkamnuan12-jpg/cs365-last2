// Simple debug script to test toast functionality
// Run this in browser console to test if toasts work

// Test if we can manually trigger a toast
const event = new CustomEvent('showToast', { 
  detail: { type: 'error', message: 'Test error message' } 
});
window.dispatchEvent(event);
