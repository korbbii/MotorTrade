console.log('MotoParts application loaded');

document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('admin-sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const toggles = document.querySelectorAll('[data-sidebar-toggle]');

  if (!sidebar || !overlay || toggles.length === 0) {
    return;
  }

  const openSidebar = () => {
    sidebar.classList.remove('-translate-x-full');
    overlay.classList.remove('pointer-events-none', 'opacity-0');
    overlay.classList.add('opacity-100');
  };

  const closeSidebar = () => {
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('pointer-events-none', 'opacity-0');
    overlay.classList.remove('opacity-100');
  };

  toggles.forEach((btn) => btn.addEventListener('click', () => {
    if (sidebar.classList.contains('-translate-x-full')) {
      openSidebar();
    } else {
      closeSidebar();
    }
  }));

  overlay.addEventListener('click', closeSidebar);

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      sidebar.classList.remove('-translate-x-full');
      overlay.classList.add('pointer-events-none', 'opacity-0');
      overlay.classList.remove('opacity-100');
    } else {
      closeSidebar();
    }
  });
});

// Inventory dropdown toggle
function toggleInventoryDropdown() {
  const dropdown = document.getElementById('inventory-dropdown');
  const arrow = document.getElementById('inventory-arrow');
  
  if (dropdown && arrow) {
    dropdown.classList.toggle('hidden');
    arrow.classList.toggle('rotate-180');
  }
}
