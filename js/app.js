/* ========================================
   AL MANAF — App Init
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Load persisted data
  Store.load();

  // Init components
  Toast.init();
  Modal.init();
  Sidebar.init();

  // Init router
  Router.init();

  // Update badges
  Sidebar.updateBadges();
});
