/* ═══════════════════════════════════════════
   CampusHub — Wireframe Interactivity
   Navigation, Tabs, Toggles, Checkboxes
   ═══════════════════════════════════════════ */

const screenLabels = {
  home: 'Dashboard',
  assignments: 'Assignments',
  notes: 'Notes',
  placements: 'Placements',
  events: 'Events',
  profile: 'Profile & Settings'
};

/**
 * Navigate between screens and update nav state
 */
function navigate(screenId) {
  // Hide all screens
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

  // Show target screen
  const target = document.getElementById('screen-' + screenId);
  if (target) {
    target.classList.add('active');
    target.scrollTop = 0;
  }

  // Update bottom nav active state
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.screen === screenId);
  });

  // Update screen label
  const label = document.getElementById('current-screen-label');
  if (label) {
    label.textContent = screenLabels[screenId] || screenId;
  }

  // For placements — navigate via card click on dashboard
  if (screenId === 'placements') {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  }
}

/**
 * Tab switching within screens
 */
document.querySelectorAll('.tab-bar').forEach(bar => {
  bar.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      bar.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
});

/**
 * Checkbox toggling
 */
document.querySelectorAll('.checkbox').forEach(cb => {
  cb.addEventListener('click', () => {
    cb.classList.toggle('checked');
    if (cb.classList.contains('checked')) {
      cb.textContent = '✓';
    } else {
      cb.textContent = '';
    }
  });
});

/**
 * Calendar day selection
 */
document.querySelectorAll('.cal-day').forEach(day => {
  day.addEventListener('click', () => {
    document.querySelectorAll('.cal-day').forEach(d => d.classList.remove('today'));
    day.classList.add('today');
  });
});

/**
 * Card hover micro-interactions
 */
document.querySelectorAll('.stat-card, .note-card, .placement-card, .event-card').forEach(card => {
  card.addEventListener('mousedown', () => {
    card.style.transform = 'scale(0.98)';
  });
  card.addEventListener('mouseup', () => {
    card.style.transform = '';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/**
 * FAB click animation
 */
document.querySelectorAll('.fab').forEach(fab => {
  fab.addEventListener('click', () => {
    fab.style.transform = 'scale(0.9) rotate(45deg)';
    setTimeout(() => {
      fab.style.transform = '';
    }, 200);
  });
});

/**
 * List item click feedback
 */
document.querySelectorAll('.list-item').forEach(item => {
  item.addEventListener('click', (e) => {
    if (e.target.closest('.checkbox')) return;
    item.style.background = 'var(--gray-100)';
    setTimeout(() => {
      item.style.background = '';
    }, 150);
  });
});
