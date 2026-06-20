// ==========================================================================
// Mock Data
// ==========================================================================

const mockLeads = [
  { id: 'LD-1001', name: 'Alice Walker', company: 'TechNova', source: 'Organic Search', score: 92, status: 'routed', assignedTo: 'Sales Team A', erpSync: 'success' },
  { id: 'LD-1002', name: 'Bob Smith', company: 'Global Solutions', source: 'Webinar', score: 85, status: 'qualified', assignedTo: 'Unassigned', erpSync: 'pending' },
  { id: 'LD-1003', name: 'Charlie Davis', company: 'Pinnacle Corp', source: 'Referral', score: 45, status: 'new', assignedTo: 'Unassigned', erpSync: '-' },
  { id: 'LD-1004', name: 'Diana Prince', company: 'Themiscyra Ind.', source: 'Direct', score: 98, status: 'routed', assignedTo: 'Enterprise Team', erpSync: 'success' },
  { id: 'LD-1005', name: 'Evan Wright', company: 'Skyline Inc', source: 'Organic Search', score: 67, status: 'qualified', assignedTo: 'Sales Team B', erpSync: 'failed' }
];

const mockRules = [
  { id: 'RUL-001', name: 'Enterprise VIP Routing', condition: 'Score > 90 AND Company Size > 1000', action: 'Route to Enterprise Team', status: true },
  { id: 'RUL-002', name: 'EMEA Regional Assign', condition: 'Region == "EMEA"', action: 'Route to EMEA Desk', status: true },
  { id: 'RUL-003', name: 'Low Score Nurture', condition: 'Score < 50', action: 'Add to Nurture Campaign', status: false },
  { id: 'RUL-004', name: 'Partner Referrals', condition: 'Source == "Partner"', action: 'Route to Channel Sales', status: true }
];

const mockErpSyncs = [
  { id: 'SYNC-8492', entity: 'TechNova (Account)', module: 'CRM Accounts', direction: 'Outbound', status: 'success', time: '2 mins ago', duration: '1.2s' },
  { id: 'SYNC-8491', entity: 'Diana Prince (Contact)', module: 'CRM Contacts', direction: 'Outbound', status: 'success', time: '15 mins ago', duration: '0.8s' },
  { id: 'SYNC-8490', entity: 'Skyline Inc (Account)', module: 'CRM Accounts', direction: 'Outbound', status: 'failed', time: '1 hour ago', duration: '5.0s (Timeout)' },
  { id: 'SYNC-8489', entity: 'Global Solutions', module: 'ERP Billing', direction: 'Inbound', status: 'pending', time: '2 hours ago', duration: '-' }
];

const mockActivities = [
  { type: 'route', text: 'Lead <strong>Diana Prince</strong> automatically routed to <strong>Enterprise Team</strong>.', time: '15 mins ago', icon: 'emerald' },
  { type: 'sync', text: 'ERP Sync failed for <strong>Skyline Inc</strong> due to API timeout.', time: '1 hour ago', icon: 'red' },
  { type: 'rule', text: 'User <strong>JD</strong> updated routing rule <strong>Low Score Nurture</strong>.', time: '3 hours ago', icon: 'blue' },
  { type: 'lead', text: 'New lead <strong>Bob Smith</strong> captured from <strong>Webinar</strong>.', time: '5 hours ago', icon: 'amber' }
];

// ==========================================================================
// Initialization & Navigation
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initCharts();
  renderDashboardComponents();
  renderTables();
  setupEventListeners();
  animateKPIs();
});

function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.content-section');
  const pageTitle = document.getElementById('page-title');
  const menuToggle = document.getElementById('menu-toggle');
  const sidebar = document.getElementById('sidebar');

  const sectionTitles = {
    'dashboard': 'Dashboard',
    'leads': 'Lead Pipeline',
    'routing': 'Routing Rules',
    'erp': 'ERP Sync',
    'activity': 'Activity Log'
  };

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Update nav active state
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');
      
      // Show correct section
      const targetSection = item.getAttribute('data-section');
      sections.forEach(sec => sec.classList.remove('active'));
      document.getElementById(`section-${targetSection}`).classList.add('active');
      
      // Update Title
      pageTitle.textContent = sectionTitles[targetSection];

      // Close sidebar on mobile
      if (window.innerWidth <= 768) {
        sidebar.classList.remove('open');
      }
    });
  });

  // Data-goto links
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = btn.getAttribute('data-goto');
      document.querySelector(`.nav-item[data-section="${target}"]`).click();
    });
  });

  // Mobile menu toggle
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });
}

// ==========================================================================
// Charts Initialization (Chart.js)
// ==========================================================================

function initCharts() {
  Chart.defaults.color = '#94a3b8';
  Chart.defaults.font.family = "'Inter', sans-serif";

  // Lead Flow Chart
  const ctxFlow = document.getElementById('canvas-lead-flow').getContext('2d');
  
  // Gradient for Captured
  const gradBlue = ctxFlow.createLinearGradient(0, 0, 0, 400);
  gradBlue.addColorStop(0, 'rgba(59, 130, 246, 0.5)');
  gradBlue.addColorStop(1, 'rgba(59, 130, 246, 0.0)');

  new Chart(ctxFlow, {
    type: 'line',
    data: {
      labels: ['1', '5', '10', '15', '20', '25', '30'],
      datasets: [
        {
          label: 'Captured',
          data: [120, 190, 150, 220, 180, 250, 310],
          borderColor: '#3b82f6',
          backgroundColor: gradBlue,
          borderWidth: 2,
          fill: true,
          tension: 0.4
        },
        {
          label: 'Routed',
          data: [100, 170, 130, 200, 160, 230, 290],
          borderColor: '#10b981',
          borderWidth: 2,
          borderDash: [5, 5],
          tension: 0.4
        },
        {
          label: 'Synced',
          data: [95, 165, 125, 195, 155, 225, 285],
          borderColor: '#8b5cf6',
          borderWidth: 2,
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, border: { display: false } },
        x: { grid: { display: false }, border: { display: false } }
      },
      interaction: { mode: 'index', intersect: false }
    }
  });

  // Source Breakdown Donut
  const ctxDonut = document.getElementById('canvas-donut').getContext('2d');
  new Chart(ctxDonut, {
    type: 'doughnut',
    data: {
      labels: ['Organic', 'Paid Ads', 'Referral', 'Events'],
      datasets: [{
        data: [45, 25, 20, 10],
        backgroundColor: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'],
        borderWidth: 0,
        hoverOffset: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '75%',
      plugins: { legend: { display: false } }
    }
  });

  // Populate Donut Legend Manually
  const legendHtml = `
    <div class="donut-legend-item"><div class="donut-legend-label"><span class="legend-dot blue"></span>Organic</div><span class="donut-legend-val">45%</span></div>
    <div class="donut-legend-item"><div class="donut-legend-label"><span class="legend-dot emerald"></span>Paid Ads</div><span class="donut-legend-val">25%</span></div>
    <div class="donut-legend-item"><div class="donut-legend-label"><span class="legend-dot violet"></span>Referral</div><span class="donut-legend-val">20%</span></div>
    <div class="donut-legend-item"><div class="donut-legend-label"><span class="legend-dot" style="background:#f59e0b"></span>Events</div><span class="donut-legend-val">10%</span></div>
  `;
  document.getElementById('donut-legend').innerHTML = legendHtml;
}

// ==========================================================================
// Render Data
// ==========================================================================

function renderDashboardComponents() {
  // Funnel
  const funnelHtml = `
    <div class="funnel-stage">
      <div class="funnel-stage-info"><h4>Total Leads</h4><p>All captured leads</p></div>
      <div class="funnel-stage-val">12,847</div>
    </div>
    <div class="funnel-stage" style="border-left-color: var(--amber); margin-left: 10px;">
      <div class="funnel-stage-info"><h4>Qualified</h4><p>Passed scoring threshold</p></div>
      <div class="funnel-stage-val">8,204</div>
    </div>
    <div class="funnel-stage" style="border-left-color: var(--emerald); margin-left: 20px;">
      <div class="funnel-stage-info"><h4>Routed</h4><p>Assigned to sales</p></div>
      <div class="funnel-stage-val">6,140</div>
    </div>
    <div class="funnel-stage" style="border-left-color: var(--violet); margin-left: 30px;">
      <div class="funnel-stage-info"><h4>Synced</h4><p>Successfully pushed to ERP</p></div>
      <div class="funnel-stage-val">5,980</div>
    </div>
  `;
  document.getElementById('funnel-container').innerHTML = funnelHtml;

  // Sync Timeline
  let timelineHtml = '';
  mockErpSyncs.slice(0, 3).forEach(sync => {
    let iconClass = sync.status === 'success' ? 'success' : sync.status === 'failed' ? 'error' : 'pending';
    let iconSvg = sync.status === 'success' ? '<path d="M20 6L9 17l-5-5"/>' : sync.status === 'failed' ? '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>' : '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>';
    
    timelineHtml += `
      <div class="timeline-item ${iconClass}">
        <div class="timeline-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:12px;height:12px">${iconSvg}</svg>
        </div>
        <div class="timeline-content">
          <div class="timeline-header">
            <span class="timeline-title">${sync.entity}</span>
            <span class="timeline-time">${sync.time}</span>
          </div>
          <div class="timeline-desc">Module: ${sync.module} | Dir: ${sync.direction}</div>
        </div>
      </div>
    `;
  });
  document.getElementById('sync-timeline').innerHTML = timelineHtml;
}

function renderTables() {
  // Leads Table
  const leadsBody = document.getElementById('leads-tbody');
  leadsBody.innerHTML = mockLeads.map(lead => {
    const scoreClass = lead.score >= 80 ? 'score-high' : lead.score >= 50 ? 'score-med' : 'score-low';
    const statusClass = lead.status;
    const erpClass = lead.erpSync === 'success' ? 'success' : lead.erpSync === 'failed' ? 'failed' : lead.erpSync === 'pending' ? 'pending' : '';
    
    return `
      <tr>
        <td><input type="checkbox"></td>
        <td><strong>${lead.name}</strong></td>
        <td>${lead.company}</td>
        <td>${lead.source}</td>
        <td class="${scoreClass}">${lead.score}</td>
        <td><span class="status-badge ${statusClass}">${lead.status}</span></td>
        <td>${lead.assignedTo}</td>
        <td>${lead.erpSync !== '-' ? `<span class="status-badge ${erpClass}">${lead.erpSync}</span>` : '-'}</td>
        <td>
          <button class="action-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg></button>
        </td>
      </tr>
    `;
  }).join('');

  // Rules Grid
  const rulesGrid = document.getElementById('rules-grid');
  rulesGrid.innerHTML = mockRules.map(rule => `
    <div class="rule-card">
      <div class="rule-header">
        <h3 class="rule-title">${rule.name}</h3>
        <div class="rule-status">
          ${rule.status ? 'Active' : 'Inactive'}
          <label class="toggle-switch">
            <input type="checkbox" ${rule.status ? 'checked' : ''}>
            <span class="toggle-slider"></span>
          </label>
        </div>
      </div>
      <div class="rule-condition">
        If: <span>${rule.condition}</span>
      </div>
      <div class="rule-action">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        Then: ${rule.action}
      </div>
      <div class="rule-footer">
        <span>ID: ${rule.id}</span>
        <button class="link-btn">Edit Rule</button>
      </div>
    </div>
  `).join('');

  // ERP Sync Table
  const erpBody = document.getElementById('erp-tbody');
  erpBody.innerHTML = mockErpSyncs.map(sync => {
    const statusClass = sync.status === 'success' ? 'success' : sync.status === 'failed' ? 'failed' : 'pending';
    return `
      <tr>
        <td>${sync.id}</td>
        <td><strong>${sync.entity}</strong></td>
        <td>${sync.module}</td>
        <td>${sync.direction}</td>
        <td><span class="status-badge ${statusClass}">${sync.status}</span></td>
        <td>${sync.time}</td>
        <td>${sync.duration}</td>
        <td>
          <button class="action-btn" title="Retry"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg></button>
        </td>
      </tr>
    `;
  }).join('');

  // Activity Feed
  const feedContainer = document.getElementById('activity-feed');
  feedContainer.innerHTML = mockActivities.map(act => {
    let svg = '';
    if(act.icon === 'emerald') svg = '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/>';
    else if(act.icon === 'red') svg = '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>';
    else if(act.icon === 'blue') svg = '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>';
    else if(act.icon === 'amber') svg = '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>';

    return `
      <div class="feed-item">
        <div class="feed-icon ${act.icon}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${svg}</svg>
        </div>
        <div class="feed-content">
          <div class="feed-text">${act.text}</div>
          <div class="feed-time">${act.time}</div>
        </div>
      </div>
    `;
  }).join('');
}

// ==========================================================================
// Interactions & Animations
// ==========================================================================

function setupEventListeners() {
  // Modal handling
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close');
  const btnAddLead = document.getElementById('btn-add-lead');

  btnAddLead.addEventListener('click', () => {
    document.getElementById('modal-title').textContent = 'Add New Lead';
    document.getElementById('modal-body').innerHTML = `
      <div class="form-group">
        <label>Full Name</label>
        <input type="text" class="form-control" placeholder="e.g. Jane Doe">
      </div>
      <div class="form-group">
        <label>Company</label>
        <input type="text" class="form-control" placeholder="e.g. Acme Corp">
      </div>
      <div class="form-group">
        <label>Email</label>
        <input type="email" class="form-control" placeholder="jane@acme.com">
      </div>
      <div class="form-actions">
        <button class="btn-secondary" id="btn-cancel-modal">Cancel</button>
        <button class="primary-btn" id="btn-save-modal">Save Lead</button>
      </div>
    `;
    modalOverlay.classList.add('active');

    document.getElementById('btn-cancel-modal').addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });

    document.getElementById('btn-save-modal').addEventListener('click', () => {
      modalOverlay.classList.remove('active');
      showToast('Lead successfully added and queued for routing!', 'success');
    });
  });

  modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
  });

  // Force Sync Button
  document.getElementById('btn-force-sync').addEventListener('click', () => {
    showToast('Force sync initiated. Processing 27 pending records...', 'success');
    document.getElementById('erp-pending-count').textContent = '0';
  });
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icon = type === 'success' 
    ? '<path d="M20 6L9 17l-5-5"/>'
    : '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>';

  toast.innerHTML = `
    <svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${icon}</svg>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Trigger reflow to start animation
  void toast.offsetWidth;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}

function animateKPIs() {
  const elements = document.querySelectorAll('.kpi-value');
  
  elements.forEach(el => {
    const target = parseFloat(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1500;
    const steps = 60;
    const stepTime = duration / steps;
    const isFloat = target % 1 !== 0;
    
    let current = 0;
    
    const timer = setInterval(() => {
      current += target / steps;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      
      let displayValue = isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString();
      el.textContent = displayValue + suffix;
    }, stepTime);
  });
}
