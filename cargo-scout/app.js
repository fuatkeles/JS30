// Cargo Scout - Main Application

// Sample Data
const sampleShipments = [
    { id: 'CS-2024-001', sender: 'ABC Elektronik', senderPhone: '+90 532 111 2233', origin: 'İstanbul', destination: 'Ankara', status: 'delivered', date: '2024-11-25', weight: '2.5kg', dimensions: '30x20x15', receiver: 'XYZ Ltd.', receiverPhone: '+90 533 444 5566' },
    { id: 'CS-2024-002', sender: 'Mega Market', senderPhone: '+90 534 222 3344', origin: 'İzmir', destination: 'Antalya', status: 'in-transit', date: '2024-11-26', weight: '5.2kg', dimensions: '45x30x25', receiver: 'Sahil Otel', receiverPhone: '+90 535 666 7788' },
    { id: 'CS-2024-003', sender: 'Tech Store', senderPhone: '+90 536 333 4455', origin: 'Bursa', destination: 'Konya', status: 'pending', date: '2024-11-27', weight: '1.8kg', dimensions: '20x15x10', receiver: 'Mehmet Demir', receiverPhone: '+90 537 888 9900' },
    { id: 'CS-2024-004', sender: 'Fashion House', senderPhone: '+90 538 444 5566', origin: 'Ankara', destination: 'İstanbul', status: 'delivered', date: '2024-11-24', weight: '3.0kg', dimensions: '40x35x20', receiver: 'Stil Butik', receiverPhone: '+90 539 111 2233' },
    { id: 'CS-2024-005', sender: 'Book World', senderPhone: '+90 540 555 6677', origin: 'İstanbul', destination: 'Trabzon', status: 'in-transit', date: '2024-11-26', weight: '4.5kg', dimensions: '35x25x20', receiver: 'Kültür Kitabevi', receiverPhone: '+90 541 333 4455' },
    { id: 'CS-2024-006', sender: 'Auto Parts', senderPhone: '+90 542 666 7788', origin: 'Kocaeli', destination: 'Adana', status: 'pending', date: '2024-11-27', weight: '8.0kg', dimensions: '50x40x30', receiver: 'Oto Servis', receiverPhone: '+90 543 555 6677' },
    { id: 'CS-2024-007', sender: 'Gıda Toptancı', senderPhone: '+90 544 777 8899', origin: 'Gaziantep', destination: 'Diyarbakır', status: 'delivered', date: '2024-11-23', weight: '15.0kg', dimensions: '60x50x40', receiver: 'Lezzet Market', receiverPhone: '+90 545 777 8899' },
    { id: 'CS-2024-008', sender: 'Mobilya Dünyası', senderPhone: '+90 546 888 9900', origin: 'Kayseri', destination: 'Samsun', status: 'in-transit', date: '2024-11-25', weight: '25.0kg', dimensions: '100x80x60', receiver: 'Ev Dekor', receiverPhone: '+90 547 999 0011' },
    { id: 'CS-2024-009', sender: 'Spor Malzemeleri', senderPhone: '+90 548 999 0011', origin: 'Antalya', destination: 'Mersin', status: 'delivered', date: '2024-11-22', weight: '6.5kg', dimensions: '55x35x25', receiver: 'Fitness Center', receiverPhone: '+90 549 111 2233' },
    { id: 'CS-2024-010', sender: 'İlaç Deposu', senderPhone: '+90 550 111 2233', origin: 'İstanbul', destination: 'Eskişehir', status: 'pending', date: '2024-11-27', weight: '2.0kg', dimensions: '25x20x15', receiver: 'Sağlık Eczanesi', receiverPhone: '+90 551 333 4455' },
    { id: 'CS-2024-011', sender: 'Tekstil AŞ', senderPhone: '+90 552 222 3344', origin: 'Denizli', destination: 'İzmir', status: 'delivered', date: '2024-11-21', weight: '12.0kg', dimensions: '70x50x40', receiver: 'Moda Mağaza', receiverPhone: '+90 553 555 6677' },
    { id: 'CS-2024-012', sender: 'Elektrik Malzeme', senderPhone: '+90 554 333 4455', origin: 'Ankara', destination: 'Bursa', status: 'in-transit', date: '2024-11-26', weight: '7.5kg', dimensions: '45x35x30', receiver: 'Aydınlatma Ltd.', receiverPhone: '+90 555 777 8899' },
];

const sampleCustomers = [
    { id: 1, name: 'Ahmet Kaya', company: 'ABC Elektronik', shipments: 45, revenue: '125.000 ₺', color: '#4d7fbe' },
    { id: 2, name: 'Elif Yıldız', company: 'Fashion House', shipments: 38, revenue: '98.500 ₺', color: '#94b444' },
    { id: 3, name: 'Mehmet Demir', company: 'Tech Store', shipments: 32, revenue: '87.200 ₺', color: '#f59e0b' },
    { id: 4, name: 'Zeynep Aksoy', company: 'Book World', shipments: 28, revenue: '65.800 ₺', color: '#ef4444' },
    { id: 5, name: 'Can Öztürk', company: 'Auto Parts', shipments: 25, revenue: '112.300 ₺', color: '#8b5cf6' },
    { id: 6, name: 'Ayşe Korkmaz', company: 'Gıda Toptancı', shipments: 52, revenue: '145.600 ₺', color: '#ec4899' },
];

// State
let shipments = [...sampleShipments];
let currentPage = 1;
const itemsPerPage = 5;

// DOM Elements
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');
const newShipmentBtn = document.getElementById('newShipmentBtn');
const newShipmentModal = document.getElementById('newShipmentModal');
const closeModal = document.getElementById('closeModal');
const cancelModal = document.getElementById('cancelModal');
const newShipmentForm = document.getElementById('newShipmentForm');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const menuToggle = document.querySelector('.menu-toggle');
const sidebar = document.querySelector('.sidebar');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initShipments();
    initTracking();
    initCustomers();
    initCharts();
    initModal();
    initFilters();
    initMobileMenu();
    updateDashboardStats();
});

// Navigation
function initNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = item.dataset.page;
            navigateToPage(pageId);
        });
    });

    // View all links
    document.querySelectorAll('.view-all').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.dataset.page;
            navigateToPage(pageId);
        });
    });
}

function navigateToPage(pageId) {
    navItems.forEach(nav => nav.classList.remove('active'));
    pages.forEach(page => page.classList.remove('active'));

    document.querySelector(`[data-page="${pageId}"]`).classList.add('active');
    document.getElementById(pageId).classList.add('active');

    // Close mobile menu
    sidebar.classList.remove('open');

    // Initialize page-specific content
    if (pageId === 'reports') {
        initReportCharts();
    }
}

// Mobile Menu
function initMobileMenu() {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // Close sidebar when clicking outside
    document.addEventListener('click', (e) => {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    });
}

// Dashboard Stats
function updateDashboardStats() {
    const total = shipments.length;
    const delivered = shipments.filter(s => s.status === 'delivered').length;
    const inTransit = shipments.filter(s => s.status === 'in-transit').length;
    const pending = shipments.filter(s => s.status === 'pending').length;

    document.getElementById('totalShipments').textContent = total;
    document.getElementById('deliveredCount').textContent = delivered;
    document.getElementById('inTransitCount').textContent = inTransit;
    document.getElementById('pendingCount').textContent = pending;
}

// Shipments
function initShipments() {
    renderRecentShipments();
    renderShipmentsTable();
}

function renderRecentShipments() {
    const container = document.getElementById('recentShipments');
    const recent = shipments.slice(0, 5);

    container.innerHTML = recent.map(shipment => `
        <div class="shipment-item" onclick="showTracking('${shipment.id}')">
            <div class="shipment-icon stat-icon ${getStatusColor(shipment.status)}">
                <i class="fas ${getStatusIcon(shipment.status)}"></i>
            </div>
            <div class="shipment-details">
                <div class="shipment-id">${shipment.id}</div>
                <div class="shipment-route">${shipment.origin} → ${shipment.destination}</div>
            </div>
            <span class="shipment-status status-${shipment.status}">${getStatusText(shipment.status)}</span>
        </div>
    `).join('');
}

function renderShipmentsTable() {
    const tbody = document.getElementById('shipmentsTableBody');
    const statusFilter = document.getElementById('statusFilter').value;

    let filteredShipments = shipments;
    if (statusFilter) {
        filteredShipments = shipments.filter(s => s.status === statusFilter);
    }

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedShipments = filteredShipments.slice(start, end);

    tbody.innerHTML = paginatedShipments.map(shipment => `
        <tr>
            <td><input type="checkbox" data-id="${shipment.id}"></td>
            <td><strong>${shipment.id}</strong></td>
            <td>${shipment.sender}</td>
            <td>${shipment.origin}</td>
            <td>${shipment.destination}</td>
            <td><span class="shipment-status status-${shipment.status}">${getStatusText(shipment.status)}</span></td>
            <td>${formatDate(shipment.date)}</td>
            <td>
                <button class="action-btn" onclick="showTracking('${shipment.id}')" title="Takip Et">
                    <i class="fas fa-map-marker-alt"></i>
                </button>
                <button class="action-btn" onclick="editShipment('${shipment.id}')" title="Düzenle">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn" onclick="deleteShipment('${shipment.id}')" title="Sil">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');

    document.getElementById('totalItems').textContent = filteredShipments.length;
    renderPagination(filteredShipments.length);
}

function renderPagination(totalItems) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const pagination = document.getElementById('pagination');

    let html = '';

    if (currentPage > 1) {
        html += `<button onclick="changePage(${currentPage - 1})"><i class="fas fa-chevron-left"></i></button>`;
    }

    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    }

    if (currentPage < totalPages) {
        html += `<button onclick="changePage(${currentPage + 1})"><i class="fas fa-chevron-right"></i></button>`;
    }

    pagination.innerHTML = html;
}

function changePage(page) {
    currentPage = page;
    renderShipmentsTable();
}

// Tracking
function initTracking() {
    const trackBtn = document.getElementById('trackBtn');
    const trackingInput = document.getElementById('trackingInput');

    trackBtn.addEventListener('click', () => {
        const trackingNumber = trackingInput.value.trim();
        if (trackingNumber) {
            showTracking(trackingNumber);
        }
    });

    trackingInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            trackBtn.click();
        }
    });

    // Global search
    document.getElementById('globalSearch').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = e.target.value.trim();
            if (query.startsWith('CS-')) {
                navigateToPage('tracking');
                document.getElementById('trackingInput').value = query;
                showTracking(query);
            }
        }
    });
}

function showTracking(trackingNumber) {
    const shipment = shipments.find(s => s.id === trackingNumber);

    if (!shipment) {
        showToast('Gönderi bulunamadı!', 'error');
        return;
    }

    navigateToPage('tracking');
    document.getElementById('trackingInput').value = trackingNumber;

    const result = document.getElementById('trackingResult');
    result.style.display = 'block';

    document.getElementById('trackingNumber').textContent = shipment.id;

    const statusSpan = document.getElementById('trackingStatus');
    statusSpan.textContent = getStatusText(shipment.status);
    statusSpan.className = `tracking-status status-${shipment.status}`;

    document.getElementById('trackingEta').textContent = getEstimatedDelivery(shipment);
    document.getElementById('senderInfo').innerHTML = `${shipment.sender}<br>${shipment.origin}, Türkiye`;
    document.getElementById('receiverInfo').innerHTML = `${shipment.receiver}<br>${shipment.destination}, Türkiye`;
    document.getElementById('packageInfo').innerHTML = `${shipment.weight}<br>${shipment.dimensions} cm`;

    renderTimeline(shipment);
}

function renderTimeline(shipment) {
    const timeline = document.getElementById('trackingTimeline');
    const events = getTimelineEvents(shipment);

    timeline.innerHTML = events.map((event, index) => `
        <div class="timeline-item ${index === 0 ? 'active' : 'completed'}">
            <div class="timeline-date">${event.date}</div>
            <div class="timeline-title">${event.title}</div>
            <div class="timeline-desc">${event.description}</div>
        </div>
    `).join('');
}

function getTimelineEvents(shipment) {
    const events = [
        { date: formatDateTime(new Date()), title: 'Güncel Durum', description: getStatusDescription(shipment.status) }
    ];

    if (shipment.status === 'in-transit' || shipment.status === 'delivered') {
        events.push({ date: formatDateTime(new Date(shipment.date)), title: 'Yola Çıktı', description: `${shipment.origin} şubesinden hareket etti` });
    }

    events.push({ date: formatDateTime(new Date(shipment.date)), title: 'Gönderi Alındı', description: `${shipment.origin} şubesine teslim edildi` });
    events.push({ date: formatDateTime(subtractDays(new Date(shipment.date), 1)), title: 'Gönderi Oluşturuldu', description: 'Sistem kaydı yapıldı' });

    return events;
}

// Customers
function initCustomers() {
    const grid = document.getElementById('customersGrid');

    grid.innerHTML = sampleCustomers.map(customer => `
        <div class="customer-card">
            <div class="customer-header">
                <div class="customer-avatar" style="background: ${customer.color}20; color: ${customer.color}">
                    ${customer.name.charAt(0)}
                </div>
                <div>
                    <div class="customer-name">${customer.name}</div>
                    <div class="customer-company">${customer.company}</div>
                </div>
            </div>
            <div class="customer-stats">
                <div class="customer-stat">
                    <span>${customer.shipments}</span>
                    <small>Gönderi</small>
                </div>
                <div class="customer-stat">
                    <span>${customer.revenue}</span>
                    <small>Toplam Ciro</small>
                </div>
            </div>
        </div>
    `).join('');
}

// Charts
function initCharts() {
    const ctx = document.getElementById('weeklyChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
            datasets: [{
                label: 'Gönderi',
                data: [22, 35, 28, 45, 38, 25, 18],
                borderColor: '#4d7fbe',
                backgroundColor: 'rgba(77, 127, 190, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#4d7fbe',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5
            }, {
                label: 'Teslim',
                data: [18, 30, 25, 40, 32, 22, 15],
                borderColor: '#94b444',
                backgroundColor: 'rgba(148, 180, 68, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#94b444',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: { color: '#9ca3af' }
                }
            },
            scales: {
                x: {
                    grid: { color: '#2d3340' },
                    ticks: { color: '#9ca3af' }
                },
                y: {
                    grid: { color: '#2d3340' },
                    ticks: { color: '#9ca3af' }
                }
            }
        }
    });
}

function initReportCharts() {
    // Monthly Chart
    const monthlyCtx = document.getElementById('monthlyChart');
    if (monthlyCtx && !monthlyCtx.chart) {
        monthlyCtx.chart = new Chart(monthlyCtx, {
            type: 'bar',
            data: {
                labels: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
                datasets: [{
                    label: 'Gönderi',
                    data: [120, 145, 165, 180, 195, 210, 185, 200, 175, 220, 245, 230],
                    backgroundColor: 'rgba(77, 127, 190, 0.8)',
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: '#9ca3af' }
                    },
                    y: {
                        grid: { color: '#2d3340' },
                        ticks: { color: '#9ca3af' }
                    }
                }
            }
        });
    }

    // Status Chart
    const statusCtx = document.getElementById('statusChart');
    if (statusCtx && !statusCtx.chart) {
        const delivered = shipments.filter(s => s.status === 'delivered').length;
        const inTransit = shipments.filter(s => s.status === 'in-transit').length;
        const pending = shipments.filter(s => s.status === 'pending').length;

        statusCtx.chart = new Chart(statusCtx, {
            type: 'doughnut',
            data: {
                labels: ['Teslim Edildi', 'Yolda', 'Beklemede'],
                datasets: [{
                    data: [delivered, inTransit, pending],
                    backgroundColor: ['#94b444', '#4d7fbe', '#f59e0b'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: '#9ca3af', padding: 20 }
                    }
                },
                cutout: '70%'
            }
        });
    }
}

// Modal
function initModal() {
    newShipmentBtn.addEventListener('click', () => {
        newShipmentModal.classList.add('active');
    });

    closeModal.addEventListener('click', () => {
        newShipmentModal.classList.remove('active');
    });

    cancelModal.addEventListener('click', () => {
        newShipmentModal.classList.remove('active');
    });

    newShipmentModal.addEventListener('click', (e) => {
        if (e.target === newShipmentModal) {
            newShipmentModal.classList.remove('active');
        }
    });

    newShipmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        createNewShipment();
    });
}

function createNewShipment() {
    const formData = new FormData(newShipmentForm);
    const newId = `CS-2024-${String(shipments.length + 1).padStart(3, '0')}`;

    const newShipment = {
        id: newId,
        sender: formData.get('senderName'),
        senderPhone: formData.get('senderPhone'),
        origin: extractCity(formData.get('originAddress')),
        destination: extractCity(formData.get('destinationAddress')),
        status: 'pending',
        date: new Date().toISOString().split('T')[0],
        weight: formData.get('weight') ? `${formData.get('weight')}kg` : 'N/A',
        dimensions: formData.get('dimensions') || 'N/A',
        receiver: formData.get('receiverName'),
        receiverPhone: formData.get('receiverPhone')
    };

    shipments.unshift(newShipment);

    newShipmentModal.classList.remove('active');
    newShipmentForm.reset();

    renderRecentShipments();
    renderShipmentsTable();
    updateDashboardStats();

    showToast(`Gönderi ${newId} başarıyla oluşturuldu!`);
}

// Filters
function initFilters() {
    document.getElementById('statusFilter').addEventListener('change', () => {
        currentPage = 1;
        renderShipmentsTable();
    });

    document.getElementById('exportBtn').addEventListener('click', () => {
        exportShipments();
    });

    // Select all checkbox
    document.getElementById('selectAll').addEventListener('change', (e) => {
        const checkboxes = document.querySelectorAll('#shipmentsTableBody input[type="checkbox"]');
        checkboxes.forEach(cb => cb.checked = e.target.checked);
    });
}

function exportShipments() {
    const csv = convertToCSV(shipments);
    downloadCSV(csv, 'gonderiler.csv');
    showToast('Veriler başarıyla dışa aktarıldı!');
}

function convertToCSV(data) {
    const headers = ['Takip No', 'Gönderici', 'Çıkış', 'Varış', 'Durum', 'Tarih'];
    const rows = data.map(s => [s.id, s.sender, s.origin, s.destination, getStatusText(s.status), s.date]);
    return [headers, ...rows].map(row => row.join(',')).join('\n');
}

function downloadCSV(csv, filename) {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
}

// Shipment Actions
function editShipment(id) {
    showToast(`${id} düzenleme modunda`);
    // In a real app, this would open an edit modal
}

function deleteShipment(id) {
    if (confirm(`${id} numaralı gönderiyi silmek istediğinizden emin misiniz?`)) {
        shipments = shipments.filter(s => s.id !== id);
        renderRecentShipments();
        renderShipmentsTable();
        updateDashboardStats();
        showToast(`${id} silindi`);
    }
}

// Helper Functions
function getStatusText(status) {
    const statusMap = {
        'pending': 'Beklemede',
        'in-transit': 'Yolda',
        'delivered': 'Teslim Edildi',
        'cancelled': 'İptal'
    };
    return statusMap[status] || status;
}

function getStatusColor(status) {
    const colorMap = {
        'pending': 'orange',
        'in-transit': 'blue',
        'delivered': 'green',
        'cancelled': 'red'
    };
    return colorMap[status] || 'blue';
}

function getStatusIcon(status) {
    const iconMap = {
        'pending': 'fa-clock',
        'in-transit': 'fa-truck',
        'delivered': 'fa-check-circle',
        'cancelled': 'fa-times-circle'
    };
    return iconMap[status] || 'fa-box';
}

function getStatusDescription(status) {
    const descMap = {
        'pending': 'Gönderi işleme alınmayı bekliyor',
        'in-transit': 'Gönderi yolda, teslimat sürecinde',
        'delivered': 'Gönderi başarıyla teslim edildi',
        'cancelled': 'Gönderi iptal edildi'
    };
    return descMap[status] || '';
}

function getEstimatedDelivery(shipment) {
    if (shipment.status === 'delivered') {
        return 'Teslim Edildi';
    }
    const date = new Date(shipment.date);
    date.setDate(date.getDate() + 3);
    return formatDate(date);
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatDateTime(date) {
    return date.toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function subtractDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() - days);
    return result;
}

function extractCity(address) {
    // Simple extraction - in real app, would use proper address parsing
    const cities = ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Gaziantep', 'Mersin', 'Diyarbakır', 'Kayseri', 'Eskişehir', 'Trabzon', 'Samsun', 'Denizli', 'Kocaeli'];
    for (const city of cities) {
        if (address.toLowerCase().includes(city.toLowerCase())) {
            return city;
        }
    }
    return address.split(',')[0] || 'Türkiye';
}

function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    toast.querySelector('i').className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
    toast.style.borderColor = type === 'success' ? '#94b444' : '#ef4444';
    toast.querySelector('i').style.color = type === 'success' ? '#94b444' : '#ef4444';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// Profile Form
document.getElementById('profileForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Profil bilgileri güncellendi!');
});
