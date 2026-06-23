const API_BASE = window.location.origin;

// Local states for UI elements not fully bound to the API DB
let localSurveys = [
    { id: 1, client: 'Vijay Kadam', engineer: 'Rahul G.', date: '2026-06-09', status: 'Scheduled', details: 'Roof Area: ~800 sq ft, shading by trees east side.' }
];

window.onload = () => {
    const token = localStorage.getItem('adminToken');
    if (token) {
        showDashboard();
        fetchData();
        generateSimulatedPower();
    }
};

async function handleAdminLogin(e) {
    e.preventDefault();
    const username = document.getElementById('adminUser').value;
    const password = document.getElementById('adminPass').value;

    try {
        const response = await fetch(`${API_BASE}/admin-login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        if (response.ok) {
            localStorage.setItem('adminToken', data.token);
            showDashboard();
            fetchData();
            generateSimulatedPower();
        } else {
            document.getElementById('loginStatus').innerText = data.error || 'Login failed';
            document.getElementById('loginStatus').style.color = 'red';
        }
    } catch (err) {
        document.getElementById('loginStatus').innerText = 'Server error';
        document.getElementById('loginStatus').style.color = 'red';
    }
}

function showDashboard() {
    document.getElementById('adminLogin').style.display = 'none';
    document.getElementById('dashboard').style.display = 'flex';
}

function logout() {
    localStorage.removeItem('adminToken');
    document.getElementById('adminLogin').style.display = 'flex';
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('loginStatus').innerText = '';
}

// Sidebar Tab Switcher
function switchTab(tabId) {
    document.querySelectorAll('.sidebar-menu li').forEach(li => li.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.add('hidden'));

    const activeLi = document.querySelector(`.sidebar-menu li[data-panel="${tabId}"]`);
    if (activeLi) activeLi.classList.add('active');

    const activePanel = document.getElementById(tabId);
    if (activePanel) activePanel.classList.remove('hidden');

    // Update Topbar Title
    const titleText = activeLi ? activeLi.querySelector('span:last-child').innerText : 'Dashboard';
    document.getElementById('currentTabTitle').innerText = titleText;
}

// Role-Based Access Control Simulation
function handleRoleSimulation() {
    const role = document.getElementById('userRoleSelect').value;
    const menuItems = document.querySelectorAll('.sidebar-menu li');
    
    // Define allowed panels per role
    const permissions = {
        admin: ['dashboard-panel', 'leads-panel', 'surveys-panel', 'projects-panel', 'design-panel', 'inventory-panel', 'monitoring-panel', 'tickets-panel', 'billing-panel', 'documents-panel', 'gis-panel', 'audit-panel', 'reports-panel', 'customers-panel', 'settings-panel', 'ai-panel'],
        sales: ['dashboard-panel', 'leads-panel', 'surveys-panel', 'design-panel', 'billing-panel', 'reports-panel', 'ai-panel'],
        engineer: ['dashboard-panel', 'surveys-panel', 'design-panel', 'projects-panel', 'inventory-panel', 'monitoring-panel', 'ai-panel'],
        technician: ['dashboard-panel', 'projects-panel', 'inventory-panel', 'monitoring-panel', 'tickets-panel', 'ai-panel'],
        customer: ['dashboard-panel', 'monitoring-panel', 'billing-panel', 'documents-panel', 'ai-panel']
    };

    const allowed = permissions[role] || permissions.admin;

    menuItems.forEach(item => {
        const panel = item.getAttribute('data-panel');
        if (allowed.includes(panel)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });

    // Automatically switch to first allowed tab
    switchTab(allowed[0]);
    showNotification(`Switched interface to ${role.toUpperCase()} mode.`);
}

function showNotification(msg) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast show';
    toast.innerText = msg;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Global data store loaded from API
let dashboardData = { enquiries: [], applications: [], users: [], leads: [], projects: [], inventory: [], tickets: [], invoices: [] };

async function fetchData() {
    const token = localStorage.getItem('adminToken');
    if (!token) return;

    try {
        const response = await fetch(`${API_BASE}/admin/data`, {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
            dashboardData = await response.json();
            
            // Render basic lists
            renderEnquiries(dashboardData.enquiries);
            renderApplications(dashboardData.applications);

            // Render advanced CRM/ERP lists
            renderLeads(dashboardData.leads);
            renderSurveys();
            renderProjects(dashboardData.projects);
            renderInventory(dashboardData.inventory);
            renderTickets(dashboardData.tickets);
            renderInvoices(dashboardData.invoices);

            // Calculate Overview Statistics
            updateOverviewStats();

            // Render Reports and Customers panels
            renderReports();
            renderCustomers();

        } else if (response.status === 401 || response.status === 403) {
            logout();
        }
    } catch (err) {
        console.error('Failed to fetch dashboard data', err);
    }
}

// Update Overview Dashboard Counts
function updateOverviewStats() {
    const totalCustomers = dashboardData.users.filter(u => u.role === 'user').length + 120; // Simulated offset
    const activeProjects = dashboardData.projects.filter(p => p.status !== 'Closed').length;
    const totalInvoicesPaid = dashboardData.invoices.filter(i => i.status === 'Paid').reduce((acc, curr) => acc + curr.total, 0);
    
    document.getElementById('totalCustCount').innerText = totalCustomers;
    document.getElementById('activeProjCount').innerText = activeProjects;
    document.getElementById('totalRevenue').innerText = `₹${(totalInvoicesPaid / 100000).toFixed(1)}L`;
}

// Render Enquiries Table
function renderEnquiries(enquiries) {
    const tbody = document.getElementById('enquiriesTableBody');
    tbody.innerHTML = enquiries.slice(0, 5).map(eq => {
        return `
            <tr>
                <td><strong>${eq.name}</strong><br><small class="text-slate-400">${eq.phone}</small></td>
                <td><span class="inline-block bg-slate-100 text-slate-800 text-xs px-2 py-1 rounded font-bold">${eq.service_title || 'General'}</span></td>
                <td><span class="text-xs text-slate-500">${eq.address || 'Not specified'}</span></td>
                <td><small>${new Date(eq.created_at).toLocaleDateString()}</small></td>
            </tr>
        `;
    }).join('');
}

// Render Scheme Applications Table
function renderApplications(apps) {
    const tbody = document.getElementById('applicationsTableBody');
    tbody.innerHTML = apps.slice(0, 5).map(app => {
        let statusColor = 'bg-amber-100 text-amber-800';
        if (app.status === 'approved') statusColor = 'bg-emerald-100 text-emerald-800';
        
        return `
            <tr>
                <td><strong>${app.name}</strong></td>
                <td><span class="text-xs uppercase">${app.scheme_type}</span></td>
                <td><span class="text-xs font-bold px-2 py-1 rounded ${statusColor}">${app.status || 'Pending'}</span></td>
            </tr>
        `;
    }).join('');
}

// --- Lead Management Module (Kanban) ---
function renderLeads(leads) {
    const columns = ['new', 'contacted', 'survey', 'proposal', 'won'];
    columns.forEach(col => {
        document.getElementById(`list-${col}`).innerHTML = '';
        document.getElementById(`count-${col}`).innerText = '0';
    });

    leads.forEach(lead => {
        let colId = 'new';
        const status = lead.status.toLowerCase();
        if (status.includes('contact')) colId = 'contacted';
        else if (status.includes('survey')) colId = 'survey';
        else if (status.includes('proposal') || status.includes('negotiation')) colId = 'proposal';
        else if (status.includes('won') || status.includes('lost')) colId = 'won';

        const list = document.getElementById(`list-${colId}`);
        const countSpan = document.getElementById(`count-${colId}`);
        countSpan.innerText = Number(countSpan.innerText) + 1;

        const card = document.createElement('div');
        card.className = 'kanban-card';
        card.innerHTML = `
            <h5>${lead.name}</h5>
            <p>${lead.notes || 'No notes added.'}</p>
            <div class="kanban-card-footer mt-3">
                <span class="tag bg-emerald-50 text-emerald-700">${lead.phone}</span>
                <div class="flex gap-1">
                    <button class="text-slate-400 hover:text-slate-800 text-xs px-1 border border-slate-200 rounded" onclick="moveLead('${lead.id}', 'prev')">◀</button>
                    <button class="text-slate-400 hover:text-slate-800 text-xs px-1 border border-slate-200 rounded" onclick="moveLead('${lead.id}', 'next')">▶</button>
                    <button class="text-red-500 hover:text-red-700 text-xs px-1 border border-red-200 rounded ml-1" onclick="deleteLead('${lead.id}')">✕</button>
                </div>
            </div>
        `;
        list.appendChild(card);
    });
}

function openLeadModal() {
    document.getElementById('leadModal').style.display = 'block';
}

function closeLeadModal() {
    document.getElementById('leadModal').style.display = 'none';
}

async function handleLeadModalSubmit(e) {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    const body = {
        name: document.getElementById('leadModalName').value,
        phone: document.getElementById('leadModalPhone').value,
        email: document.getElementById('leadModalEmail').value,
        assignedTo: document.getElementById('leadModalAssign').value,
        status: document.getElementById('leadModalStatus').value,
        notes: document.getElementById('leadModalNotes').value
    };

    try {
        const res = await fetch(`${API_BASE}/admin/leads`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify(body)
        });
        if (res.ok) {
            closeLeadModal();
            document.getElementById('leadModalForm').reset();
            fetchData();
            showNotification('Lead successfully created.');
        }
    } catch (err) {
        console.error(err);
    }
}

async function moveLead(id, direction) {
    const token = localStorage.getItem('adminToken');
    const lead = dashboardData.leads.find(l => l.id === id);
    if (!lead) return;

    const pipeline = ['New', 'Contacted', 'Site Survey Scheduled', 'Proposal Sent', 'Won'];
    let idx = pipeline.indexOf(lead.status);
    if (idx === -1) idx = 0;

    if (direction === 'next' && idx < pipeline.length - 1) idx++;
    else if (direction === 'prev' && idx > 0) idx--;

    try {
        const res = await fetch(`${API_BASE}/admin/leads/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status: pipeline[idx] })
        });
        if (res.ok) fetchData();
    } catch (err) {
        console.error(err);
    }
}

async function deleteLead(id) {
    if (!confirm('Delete this lead?')) return;
    const token = localStorage.getItem('adminToken');
    try {
        const res = await fetch(`${API_BASE}/admin/leads/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) fetchData();
    } catch (err) {
        console.error(err);
    }
}

// --- Site Survey Module ---
function renderSurveys() {
    const tbody = document.getElementById('surveyTableBody');
    tbody.innerHTML = localSurveys.map(s => `
        <tr>
            <td><strong>${s.client}</strong></td>
            <td>${s.engineer}</td>
            <td>${s.date}</td>
            <td><span class="inline-block bg-orange-50 text-orange-700 px-2 py-0.5 rounded text-xs font-semibold">${s.status}</span></td>
            <td><small class="text-xs text-slate-500">${s.details}</small></td>
        </tr>
    `).join('');
}

function handleSurveySchedule(e) {
    e.preventDefault();
    const client = document.getElementById('surveyClient').value;
    const phone = document.getElementById('surveyPhone').value;
    const engineer = document.getElementById('surveyEngineer').value;
    const date = document.getElementById('surveyDate').value;

    localSurveys.push({
        id: Date.now(),
        client,
        engineer,
        date,
        status: 'Scheduled',
        details: `Phone: ${phone}. Siting measurements queued.`
    });

    document.getElementById('surveyForm').reset();
    renderSurveys();
    showNotification('Survey scheduled successfully.');
}

// --- Solar Project Timelines ---
function renderProjects(projects) {
    const tbody = document.getElementById('projectTableBody');
    tbody.innerHTML = projects.map(p => {
        let progressPercent = 10;
        if (p.status === 'Survey Completed') progressPercent = 30;
        else if (p.status === 'Design Approved') progressPercent = 50;
        else if (p.status === 'Installation In Progress') progressPercent = 75;
        else if (p.status === 'Testing') progressPercent = 90;
        else if (p.status === 'Commissioned' || p.status === 'Closed') progressPercent = 100;

        return `
            <tr>
                <td><strong>${p.name}</strong></td>
                <td>${p.capacity} kW</td>
                <td>${p.assignedEngineer || 'Rahul G.'}</td>
                <td>${p.assignedTechnician || 'Milind S.'}</td>
                <td>
                    <div class="flex items-center gap-3">
                        <div class="w-24 bg-slate-200 rounded-full h-2">
                            <div class="bg-emerald-500 h-2 rounded-full" style="width: ${progressPercent}%"></div>
                        </div>
                        <span class="text-xs font-semibold text-slate-600">${p.status} (${progressPercent}%)</span>
                    </div>
                </td>
                <td>
                    <button class="text-emerald-600 hover:text-emerald-800 text-xs font-bold border border-emerald-200 px-2 py-1 rounded" onclick="advanceProjectStatus('${p.id}')">Advance State</button>
                    <button class="text-red-500 hover:text-red-700 text-xs font-bold border border-red-200 px-2 py-1 rounded ml-1" onclick="deleteProject('${p.id}')">Delete</button>
                </td>
            </tr>
        `;
    }).join('');
}

function openProjectModal() {
    document.getElementById('projectModal').style.display = 'block';
}

function closeProjectModal() {
    document.getElementById('projectModal').style.display = 'none';
}

async function handleProjectModalSubmit(e) {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    const body = {
        name: document.getElementById('projectModalName').value,
        phone: document.getElementById('projectModalPhone').value,
        capacity: Number(document.getElementById('projectModalCapacity').value),
        assignedEngineer: document.getElementById('projectModalEngineer').value || 'Rahul G.',
        assignedTechnician: document.getElementById('projectModalTechnician').value || 'Milind S.',
        status: document.getElementById('projectModalStatus').value
    };

    try {
        const res = await fetch(`${API_BASE}/admin/projects`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(body)
        });
        if (res.ok) {
            closeProjectModal();
            document.getElementById('projectModalForm').reset();
            fetchData();
            showNotification('Solar project initialized.');
        }
    } catch (err) {
        console.error(err);
    }
}

async function advanceProjectStatus(id) {
    const token = localStorage.getItem('adminToken');
    const project = dashboardData.projects.find(p => p.id === id);
    if (!project) return;

    const pipeline = ['Planning', 'Survey Completed', 'Design Approved', 'Installation In Progress', 'Testing', 'Commissioned', 'Closed'];
    let idx = pipeline.indexOf(project.status);
    if (idx === -1) idx = 0;

    if (idx < pipeline.length - 1) idx++;

    try {
        const res = await fetch(`${API_BASE}/admin/projects/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status: pipeline[idx] })
        });
        if (res.ok) fetchData();
    } catch (err) {
        console.error(err);
    }
}

async function deleteProject(id) {
    if (!confirm('Delete this project record?')) return;
    const token = localStorage.getItem('adminToken');
    try {
        const res = await fetch(`${API_BASE}/admin/projects/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) fetchData();
    } catch (err) {
        console.error(err);
    }
}

// --- Solar Design calculations ---
function calculateDesign(e) {
    e.preventDefault();
    const bill = Number(document.getElementById('designBill').value);
    const area = Number(document.getElementById('designArea').value);
    const efficiency = Number(document.getElementById('designEfficiency').value) / 100;

    // Sizing logic
    let size = Math.round((bill / 1500) * 10) / 10; // kW based on bill
    const maxAreaSize = Math.floor(area / 100); // 1kW needs 100 sq ft
    if (size > maxAreaSize) size = maxAreaSize;
    if (size < 1) size = 1;

    // Calculate panels count
    const totalPanels = Math.ceil((size * 1000) / 450); // Using 450W panels
    const estCost = size * 50000;
    const yieldKwh = Math.round(size * 4 * 365); // 4kWh per day per kW
    const savingsAnnually = (yieldKwh * 9); // Ex: avg 9 Rs per kWh
    const roiPeriod = Math.round((estCost / savingsAnnually) * 10) / 10;

    document.getElementById('predictSize').innerText = `${size} kW`;
    document.getElementById('predictPanels').innerText = totalPanels;
    document.getElementById('predictCost').innerText = `₹${(estCost / 100000).toFixed(2)}L`;
    document.getElementById('predictYield').innerText = `${yieldKwh.toLocaleString()} kWh`;
    document.getElementById('predictRoi').innerText = `${roiPeriod} Years`;

    // Render panels on virtual roof layout
    const grid = document.getElementById('virtualRoofGrid');
    grid.innerHTML = '';
    
    // Choose clean grid layout columns based on panel numbers
    if (totalPanels <= 4) grid.style.gridTemplateColumns = 'repeat(2, 1fr)';
    else if (totalPanels <= 8) grid.style.gridTemplateColumns = 'repeat(4, 1fr)';
    else grid.style.gridTemplateColumns = 'repeat(6, 1fr)';

    for (let i = 0; i < totalPanels; i++) {
        const panel = document.createElement('div');
        panel.className = 'virtual-panel';
        grid.appendChild(panel);
    }

    showNotification('AI solar design model rendered.');
}

// --- Equipment Inventory ---
function renderInventory(inv) {
    const tbody = document.getElementById('inventoryTableBody');
    tbody.innerHTML = inv.map(item => {
        const isLow = item.stock <= (item.lowStockThreshold || 10);
        const stockStyle = isLow ? 'background:#fee2e2; color:#ef4444; font-weight:700;' : '';

        return `
            <tr>
                <td><strong>${item.name}</strong></td>
                <td>${item.category}</td>
                <td><span style="padding:2px 8px; border-radius:4px; ${stockStyle}">${item.stock} units</span></td>
                <td>₹${item.unitPrice.toLocaleString()}</td>
                <td>${item.supplier || 'N/A'}</td>
                <td>
                    <button class="text-slate-600 hover:text-slate-800 text-xs border border-slate-200 px-2 py-0.5 rounded" onclick="editInventory('${item.id}')">Edit</button>
                    <button class="text-red-500 hover:text-red-700 text-xs border border-red-200 px-2 py-0.5 rounded ml-1" onclick="deleteInventory('${item.id}')">✕</button>
                </td>
            </tr>
        `;
    }).join('');
}

async function handleInventorySubmit(e) {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    const id = document.getElementById('inventoryId').value;
    const body = {
        name: document.getElementById('inventoryName').value,
        category: document.getElementById('inventoryCategory').value,
        stock: Number(document.getElementById('inventoryStock').value),
        unitPrice: Number(document.getElementById('inventoryPrice').value),
        supplier: document.getElementById('inventorySupplier').value,
        lowStockThreshold: Number(document.getElementById('inventoryThreshold').value)
    };

    const url = id ? `${API_BASE}/admin/inventory/${id}` : `${API_BASE}/admin/inventory`;
    const method = id ? 'PUT' : 'POST';

    try {
        const res = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(body)
        });
        if (res.ok) {
            resetInventoryForm();
            fetchData();
            showNotification('Inventory stock records saved.');
        }
    } catch (err) {
        console.error(err);
    }
}

function editInventory(id) {
    const item = dashboardData.inventory.find(i => i.id === id);
    if (!item) return;

    document.getElementById('inventoryId').value = item.id;
    document.getElementById('inventoryName').value = item.name;
    document.getElementById('inventoryCategory').value = item.category;
    document.getElementById('inventoryStock').value = item.stock;
    document.getElementById('inventoryPrice').value = item.unitPrice;
    document.getElementById('inventorySupplier').value = item.supplier || '';
    document.getElementById('inventoryThreshold').value = item.lowStockThreshold || 5;
}

async function deleteInventory(id) {
    if (!confirm('Delete this stock item?')) return;
    const token = localStorage.getItem('adminToken');
    try {
        const res = await fetch(`${API_BASE}/admin/inventory/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) fetchData();
    } catch (err) {
        console.error(err);
    }
}

function resetInventoryForm() {
    document.getElementById('inventoryId').value = '';
    document.getElementById('inventoryForm').reset();
}

// --- Real-time Power Chart Generation ---
function generateSimulatedPower() {
    const wrap = document.getElementById('powerChartWrap');
    if (!wrap) return;
    wrap.innerHTML = '';

    const hours = ['6AM', '8AM', '10AM', '12PM', '2PM', '4PM', '6PM'];
    
    // Symmetrical Bell curve matching solar generation peaks
    const peaks = [5, 25, 65, 95, 75, 40, 10]; 

    hours.forEach((h, idx) => {
        const randOffset = Math.floor(Math.random() * 8) - 4; // Add slight variation
        let heightPct = peaks[idx] + randOffset;
        if (heightPct < 2) heightPct = 2;
        if (heightPct > 100) heightPct = 100;

        const valKw = ((heightPct * 5.2) / 100).toFixed(1); // Scale system size to max 5.2kW

        const barWrap = document.createElement('div');
        barWrap.className = 'chart-bar-wrap';
        barWrap.innerHTML = `
            <div class="chart-bar-fill" data-value="${valKw} kW" style="height: ${heightPct}%;"></div>
            <span class="chart-label-x">${h}</span>
        `;
        wrap.appendChild(barWrap);
    });

    // Randomize current power reading text
    const curVal = ((Math.random() * 2) + 3).toFixed(2);
    const curValEl = document.getElementById('currentPowerVal');
    if (curValEl) curValEl.innerText = `${curVal} kW`;
}

// --- Service Ticket System ---
function renderTickets(tickets) {
    const tbody = document.getElementById('ticketTableBody');
    tbody.innerHTML = tickets.map(t => {
        let pColor = 'bg-slate-100 text-slate-800';
        if (t.priority === 'High') pColor = 'bg-amber-100 text-amber-800';
        else if (t.priority === 'Critical') pColor = 'bg-rose-100 text-rose-800';

        return `
            <tr>
                <td><strong>${t.name}</strong><br><small class="text-slate-400">${t.phone}</small></td>
                <td><strong>${t.title}</strong><br><small>${t.description}</small></td>
                <td><span class="tag ${pColor}">${t.priority}</span></td>
                <td>${t.assignedTo || 'Unassigned'}</td>
                <td><span class="tag bg-sky-50 text-sky-700">${t.status}</span></td>
                <td>
                    <button class="text-slate-600 hover:text-slate-800 text-xs border border-slate-200 px-2 py-0.5 rounded" onclick="editTicket('${t.id}')">Edit</button>
                    <button class="text-red-500 hover:text-red-700 text-xs border border-red-200 px-2 py-0.5 rounded ml-1" onclick="deleteTicket('${t.id}')">✕</button>
                </td>
            </tr>
        `;
    }).join('');
}

async function handleTicketSubmit(e) {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    const id = document.getElementById('ticketId').value;
    const body = {
        name: document.getElementById('ticketName').value,
        phone: document.getElementById('ticketPhone').value,
        title: document.getElementById('ticketTitle').value,
        description: document.getElementById('ticketDesc').value,
        priority: document.getElementById('ticketPriority').value,
        assignedTo: document.getElementById('ticketAssigned').value,
        status: id ? undefined : 'Open' // Keep existing status if edit
    };

    const url = id ? `${API_BASE}/admin/tickets/${id}` : `${API_BASE}/admin/tickets`;
    const method = id ? 'PUT' : 'POST';

    try {
        const res = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(body)
        });
        if (res.ok) {
            resetTicketForm();
            fetchData();
            showNotification('Service ticket updated.');
        }
    } catch (err) {
        console.error(err);
    }
}

function editTicket(id) {
    const t = dashboardData.tickets.find(item => item.id === id);
    if (!t) return;

    document.getElementById('ticketId').value = t.id;
    document.getElementById('ticketName').value = t.name;
    document.getElementById('ticketPhone').value = t.phone || '';
    document.getElementById('ticketTitle').value = t.title;
    document.getElementById('ticketDesc').value = t.description;
    document.getElementById('ticketPriority').value = t.priority;
    document.getElementById('ticketAssigned').value = t.assignedTo || '';
}

async function deleteTicket(id) {
    if (!confirm('Delete this service ticket?')) return;
    const token = localStorage.getItem('adminToken');
    try {
        const res = await fetch(`${API_BASE}/admin/tickets/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) fetchData();
    } catch (err) {
        console.error(err);
    }
}

function resetTicketForm() {
    document.getElementById('ticketId').value = '';
    document.getElementById('ticketForm').reset();
}

// --- Billing & Invoices ---
function calculateInvoiceTotal() {
    const amount = Number(document.getElementById('invoiceAmount').value);
    const taxPercent = Number(document.getElementById('invoiceTaxPercent').value);
    const total = amount + (amount * taxPercent / 100);
    document.getElementById('invoiceTotal').value = total;
}

function renderInvoices(invoices) {
    const tbody = document.getElementById('invoiceTableBody');
    tbody.innerHTML = invoices.map(i => {
        let statusColor = 'bg-red-50 text-red-700';
        if (i.status === 'Paid') statusColor = 'bg-emerald-50 text-emerald-700';

        return `
            <tr>
                <td><strong>${i.name}</strong></td>
                <td>₹${i.amount.toLocaleString()}</td>
                <td><strong>₹${i.total.toLocaleString()}</strong></td>
                <td><span class="tag ${statusColor}">${i.status}</span></td>
                <td>${i.dueDate}</td>
                <td>
                    <button class="text-emerald-600 hover:text-emerald-800 text-xs border border-emerald-200 px-2 py-0.5 rounded" onclick="printInvoice('${i.id}')">Print / PDF</button>
                    <button class="text-red-500 hover:text-red-700 text-xs border border-red-200 px-2 py-0.5 rounded ml-1" onclick="deleteInvoice('${i.id}')">✕</button>
                </td>
            </tr>
        `;
    }).join('');
}

async function handleInvoiceSubmit(e) {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    const amount = Number(document.getElementById('invoiceAmount').value);
    const taxPercent = Number(document.getElementById('invoiceTaxPercent').value);
    const body = {
        name: document.getElementById('invoiceName').value,
        amount: amount,
        tax: amount * taxPercent / 100,
        total: amount + (amount * taxPercent / 100),
        status: document.getElementById('invoiceStatus').value,
        dueDate: document.getElementById('invoiceDueDate').value
    };

    try {
        const res = await fetch(`${API_BASE}/admin/invoices`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(body)
        });
        if (res.ok) {
            document.getElementById('invoiceForm').reset();
            fetchData();
            showNotification('Invoice generated successfully.');
        }
    } catch (err) {
        console.error(err);
    }
}

async function deleteInvoice(id) {
    if (!confirm('Delete this invoice ledger record?')) return;
    const token = localStorage.getItem('adminToken');
    try {
        const res = await fetch(`${API_BASE}/admin/invoices/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) fetchData();
    } catch (err) {
        console.error(err);
    }
}

function printInvoice(id) {
    const inv = dashboardData.invoices.find(i => i.id === id);
    if (!inv) return;
    
    // Standard visual print simulated view
    const printWindow = window.open('', '_blank', 'width=800,height=600');
    printWindow.document.write(`
        <html>
        <head>
            <title>Invoice - ${inv.name}</title>
            <style>
                body { font-family: sans-serif; padding: 40px; color: #333; }
                .header { display: flex; justify-content: space-between; border-bottom: 2px solid #ddd; padding-bottom: 20px; }
                .details { margin: 40px 0; display: flex; justify-content: space-between; }
                table { width: 100%; border-collapse: collapse; margin-top: 30px; }
                th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
                th { background-color: #f5f5f5; }
                .total-box { text-align: right; margin-top: 30px; font-size: 1.2rem; }
            </style>
        </head>
        <body>
            <div class="header">
                <div>
                    <h2>GREENENERGY SOLUTIONS</h2>
                    <p>Satara, Maharashtra, India</p>
                </div>
                <div>
                    <h1>INVOICE</h1>
                    <p>Invoice ID: #${inv.id}</p>
                </div>
            </div>
            <div class="details">
                <div>
                    <h3>Billed To:</h3>
                    <p><strong>${inv.name}</strong></p>
                    <p>Maharashtra, India</p>
                </div>
                <div>
                    <h3>Invoice Details:</h3>
                    <p>Due Date: ${inv.dueDate}</p>
                    <p>Payment Status: <strong>${inv.status}</strong></p>
                </div>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Item Description</th>
                        <th>Taxable Price</th>
                        <th>GST Tax Charge</th>
                        <th>Total Amount</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Solar EPC Equipment & Installation Work Order</td>
                        <td>₹${inv.amount.toLocaleString()}</td>
                        <td>₹${inv.tax.toLocaleString()}</td>
                        <td><strong>₹${inv.total.toLocaleString()}</strong></td>
                    </tr>
                </tbody>
            </table>
            <div class="total-box">
                <p>Gross Amount Due: <strong>₹${inv.total.toLocaleString()}</strong></p>
            </div>
            <script>window.print();</script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// --- AI Chatbot Assistant ---
function handleChatKey(e) {
    if (e.key === 'Enter') {
        sendAiMessage();
    }
}

function sendAiMessage() {
    const input = document.getElementById('aiChatInput');
    const msg = input.value.trim();
    if (!msg) return;

    appendChatBubble('user', msg);
    input.value = '';

    // Simulate AI thinking and reply
    setTimeout(() => {
        const query = msg.toLowerCase();
        let reply = "I am ready to help. Try asking about panel capacity sizing, installation costs, ROI payback, or system maintenance alerts!";

        if (query.includes('panel') || query.includes('how many')) {
            reply = "Based on typical solar insolation in Satara region, a 3kW system requires 7-8 Mono PERC panels (450W each), requiring 300 sq.ft. of shadow-free rooftop space.";
        } else if (query.includes('roi') || query.includes('payback') || query.includes('saving')) {
            reply = "The average payback period for residential systems in Maharashtra is 3.5 years. With a 25-year panel warranty, you yield free clean power and save over ₹4.5L in net utility expenses.";
        } else if (query.includes('maintenance') || query.includes('fault') || query.includes('error')) {
            reply = "Our predictive fault analytics tracks current health at 98%. Everything is normal. Cleaning dust off modules every 15 days is recommended for peak yield.";
        } else if (query.includes('cost') || query.includes('price')) {
            reply = "Solar installations standardly cost approximately ₹50,000 per kW. Government subsidy under PM-Surya Ghar program covers up to 40% of standard capital cost.";
        }

        appendChatBubble('bot', reply);
    }, 800);
}

function appendChatBubble(sender, text) {
    const body = document.getElementById('aiChatBody');
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.innerHTML = text;
    body.appendChild(bubble);
    body.scrollTop = body.scrollHeight;
}

// Reports render function
function renderReports() {
    // 1. Lead Conversion Rate
    const wonCount = dashboardData.leads.filter(l => l.status === 'Won').length;
    const totalLeads = dashboardData.leads.length;
    const rate = totalLeads > 0 ? Math.round((wonCount / totalLeads) * 100) : 75; // 75% fallback
    
    const rateCircle = document.getElementById('conversionRateCircle');
    const rateText = document.getElementById('conversionRateText');
    if (rateCircle && rateText) {
        rateCircle.setAttribute('stroke-dashoffset', 251.2 - (251.2 * rate / 100));
        rateText.textContent = `${rate}%`;
    }

    // 2. Revenue SVG Graph
    const revSvg = document.getElementById('reportsRevenueSvg');
    if (revSvg) {
        revSvg.innerHTML = '';
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        const revenueValues = [2.4, 3.8, 5.2, 4.5, 6.1, 5.8]; // In Lakhs
        const totalPaid = dashboardData.invoices.filter(i => i.status === 'Paid').reduce((acc, curr) => acc + curr.total, 0);
        if (totalPaid > 0) {
            revenueValues[5] = Math.round((5.8 + totalPaid / 100000) * 10) / 10;
        }

        const width = 500;
        const height = 240;
        const padding = 40;
        const maxVal = Math.max(...revenueValues);

        // Grid lines & labels
        for (let i = 0; i <= 4; i++) {
            const y = padding + i * (height - 2 * padding) / 4;
            const gridVal = (maxVal - i * maxVal / 4).toFixed(1);

            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', padding);
            line.setAttribute('y1', y);
            line.setAttribute('x2', width - padding);
            line.setAttribute('y2', y);
            line.setAttribute('stroke', '#e2e8f0');
            line.setAttribute('stroke-width', '1');
            revSvg.appendChild(line);

            const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            txt.setAttribute('x', padding - 10);
            txt.setAttribute('y', y + 4);
            txt.setAttribute('font-size', '10px');
            txt.setAttribute('fill', '#94a3b8');
            txt.setAttribute('text-anchor', 'end');
            txt.textContent = `₹${gridVal}L`;
            revSvg.appendChild(txt);
        }

        // Build path & points
        let points = '';
        revenueValues.forEach((val, idx) => {
            const x = padding + idx * (width - 2 * padding) / (revenueValues.length - 1);
            const y = height - padding - (val / maxVal) * (height - 2 * padding);
            points += `${idx === 0 ? 'M' : 'L'} ${x} ${y} `;

            // Dot
            const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            dot.setAttribute('cx', x);
            dot.setAttribute('cy', y);
            dot.setAttribute('r', '5');
            dot.setAttribute('fill', '#16a34a');
            revSvg.appendChild(dot);

            // Label X
            const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            label.setAttribute('x', x);
            label.setAttribute('y', height - padding + 18);
            label.setAttribute('font-size', '10px');
            label.setAttribute('fill', '#64748b');
            label.setAttribute('text-anchor', 'middle');
            label.textContent = months[idx];
            revSvg.appendChild(label);
        });

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', points);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', '#16a34a');
        path.setAttribute('stroke-width', '3');
        revSvg.appendChild(path);
    }

    // 3. System Performance double graph
    const perfSvg = document.getElementById('reportsPerformanceSvg');
    if (perfSvg) {
        perfSvg.innerHTML = '';
        const width = 500;
        const height = 200;
        const padding = 35;
        const hours = ['8AM', '10AM', '12PM', '2PM', '4PM', '6PM'];
        const genKw = [1.2, 3.4, 5.0, 4.8, 2.5, 0.8]; 
        const temp = [28, 31, 34, 35, 33, 30]; 

        const maxKw = 6;
        const maxTemp = 40;

        let genPoints = '';
        let tempPoints = '';

        hours.forEach((h, idx) => {
            const x = padding + idx * (width - 2 * padding) / (hours.length - 1);
            const yKw = height - padding - (genKw[idx] / maxKw) * (height - 2 * padding);
            const yTemp = height - padding - (temp[idx] / maxTemp) * (height - 2 * padding);

            genPoints += `${idx === 0 ? 'M' : 'L'} ${x} ${yKw} `;
            tempPoints += `${idx === 0 ? 'M' : 'L'} ${x} ${yTemp} `;

            const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            label.setAttribute('x', x);
            label.setAttribute('y', height - padding + 15);
            label.setAttribute('font-size', '9px');
            label.setAttribute('fill', '#94a3b8');
            label.setAttribute('text-anchor', 'middle');
            label.textContent = h;
            perfSvg.appendChild(label);
        });

        const genPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        genPath.setAttribute('d', genPoints);
        genPath.setAttribute('fill', 'none');
        genPath.setAttribute('stroke', '#10b981');
        genPath.setAttribute('stroke-width', '2.5');
        perfSvg.appendChild(genPath);

        const tempPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        tempPath.setAttribute('d', tempPoints);
        tempPath.setAttribute('fill', 'none');
        tempPath.setAttribute('stroke', '#f59e0b');
        tempPath.setAttribute('stroke-dasharray', '4,4');
        tempPath.setAttribute('stroke-width', '2');
        perfSvg.appendChild(tempPath);

        const legendGen = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        legendGen.setAttribute('x', padding + 10);
        legendGen.setAttribute('y', padding);
        legendGen.setAttribute('font-size', '10px');
        legendGen.setAttribute('fill', '#10b981');
        legendGen.textContent = '● Solar Yield (kW)';
        perfSvg.appendChild(legendGen);

        const legendTemp = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        legendTemp.setAttribute('x', padding + 120);
        legendTemp.setAttribute('y', padding);
        legendTemp.setAttribute('font-size', '10px');
        legendTemp.setAttribute('fill', '#f59e0b');
        legendTemp.textContent = '╌ Ambient Temp (°C)';
        perfSvg.appendChild(legendTemp);
    }

    // 4. Inventory Shortage Alerts
    const reportsInvBody = document.getElementById('reportsInventoryAlertsBody');
    if (reportsInvBody) {
        const lowStockItems = dashboardData.inventory.filter(item => item.stock <= (item.lowStockThreshold || 10));
        if (lowStockItems.length === 0) {
            reportsInvBody.innerHTML = `<tr><td colspan="4" class="text-center text-slate-400 py-4">All equipment stock levels are healthy.</td></tr>`;
        } else {
            reportsInvBody.innerHTML = lowStockItems.map(item => `
                <tr style="background-color: #fef2f2;">
                    <td><strong>${item.name}</strong></td>
                    <td class="text-red-600 font-bold">${item.stock} units</td>
                    <td>${item.lowStockThreshold || 10}</td>
                    <td><span class="inline-block bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded font-semibold">Restock Required</span></td>
                </tr>
            `).join('');
        }
    }
}

// Customer Management render function
function renderCustomers() {
    const custBody = document.getElementById('customersTableBody');
    if (custBody) {
        const users = dashboardData.users.filter(u => u.role === 'user');
        if (users.length === 0) {
            custBody.innerHTML = `<tr><td colspan="5" class="text-center text-slate-400 py-6">No customer accounts registered yet.</td></tr>`;
        } else {
            custBody.innerHTML = users.map(user => {
                const app = dashboardData.applications.find(a => a.phone === user.phone);
                const schemeName = app ? app.scheme_type.toUpperCase() : 'None';
                const schemeStatus = app ? app.status.toUpperCase() : 'N/A';
                let statusStyle = 'bg-slate-100 text-slate-800';
                if (schemeStatus === 'APPROVED') statusStyle = 'bg-emerald-100 text-emerald-800';
                else if (schemeStatus === 'PENDING') statusStyle = 'bg-amber-100 text-amber-800';

                return `
                    <tr>
                        <td><strong>${user.phone}</strong></td>
                        <td><span class="inline-block bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded font-bold">${user.role}</span></td>
                        <td>${schemeName}</td>
                        <td><span class="inline-block text-xs px-2 py-0.5 rounded font-bold ${statusStyle}">${schemeStatus}</span></td>
                        <td><small>${new Date(user.created_at).toLocaleDateString()}</small></td>
                    </tr>
                `;
            }).join('');
        }
    }
}
