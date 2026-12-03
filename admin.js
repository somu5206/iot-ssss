/* ==========================================================================
   SMART HOME – Frontend-Only Admin Dashboard Logic
   ========================================================================== */

const STORAGE_KEYS = {
  PROPERTIES: "smarthome_properties_v1",
  FAVORITES: "smarthome_favorites_v1",
  BOOKINGS: "smarthome_bookings_v1",
  THEME: "smarthome_theme_v1",
  ADMIN_SESSION: "smarthome_admin_demo_session"
};

const FALLBACK_IMG = "assets/images/fallback-house.svg";

function getProps() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PROPERTIES)) || [];
  } catch {
    return [];
  }
}

function saveProps(list) {
  localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(list));
}

function getBookings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS)) || [];
  } catch {
    return [];
  }
}

function saveBookings(list) {
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(list));
}

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITES)) || [];
  } catch {
    return [];
  }
}

function formatINR(val) {
  return "₹" + Number(val || 0).toLocaleString("en-IN");
}

function adminToast(msg, isError = false) {
  const box = document.getElementById("adminToastContainer");
  if (!box) return;
  const t = document.createElement("div");
  t.className = `toast ${isError ? "error" : ""}`;
  t.textContent = msg;
  box.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

/* ==========================================================================
   Theme & Auth
   ========================================================================== */
function initAdminTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
  document.documentElement.setAttribute("data-theme", saved);
  const btn = document.getElementById("adminThemeToggle");
  if (!btn) return;
  const syncIcon = (theme) => {
    btn.innerHTML = theme === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  };
  syncIcon(saved);
  btn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEYS.THEME, next);
    syncIcon(next);
  });
}

function checkAuth() {
  const gate = document.getElementById("loginGate");
  const app = document.getElementById("adminApp");
  const isAuthed = sessionStorage.getItem(STORAGE_KEYS.ADMIN_SESSION) === "true";
  gate.hidden = isAuthed;
  app.hidden = !isAuthed;
  if (isAuthed) renderAllAdmin();
}

function initLogin() {
  const form = document.getElementById("adminLoginForm");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("adminUser").value.trim();
    const p = document.getElementById("adminPass").value.trim();
    if (u === "admin" && p === "admin123") {
      sessionStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, "true");
      adminToast("Signed in to Demo Admin Dashboard");
      checkAuth();
    } else {
      adminToast("Invalid demo credentials. Use admin / admin123.", true);
    }
  });

  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    sessionStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
    checkAuth();
  });
}

/* ==========================================================================
   Sidebar Tabs
   ========================================================================== */
function switchTab(tabName) {
  document.querySelectorAll(".side-link[data-tab]").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.hidden = p.id !== `tab-${tabName}`;
  });
  const titles = {
    dashboard: "Dashboard Overview",
    properties: "Property Management",
    bookings: "Customer Visit Bookings",
    customers: "Customer Directory",
    settings: "Demo Settings"
  };
  document.getElementById("pageHeading").textContent = titles[tabName] || "Admin";
  document.getElementById("adminSidebar")?.classList.remove("open");
}

function initNavigation() {
  document.querySelectorAll(".side-link[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.jump));
  });
  document.getElementById("openSidebarBtn")?.addEventListener("click", () => {
    document.getElementById("adminSidebar").classList.add("open");
  });
  document.getElementById("closeSidebarBtn")?.addEventListener("click", () => {
    document.getElementById("adminSidebar").classList.remove("open");
  });
}

/* ==========================================================================
   Rendering Dashboard, Properties, Bookings, Customers
   ========================================================================== */
function renderStatsAndOverview() {
  const props = getProps();
  const bookings = getBookings();
  const favs = getFavorites();

  document.getElementById("statProperties").textContent = props.length;
  document.getElementById("statBookings").textContent = bookings.length;
  document.getElementById("statFavorites").textContent = favs.length;

  const avg = props.length
    ? Math.round(props.reduce((sum, p) => sum + Number(p.rent || 0), 0) / props.length)
    : 0;
  document.getElementById("statAvgRent").textContent = formatINR(avg);

  const recentBookingsEl = document.getElementById("recentBookingsList");
  recentBookingsEl.innerHTML = bookings.length
    ? bookings.slice(0, 4).map((b) => `
      <div class="mini-item">
        <div>
          <strong>${b.name} (${b.ref})</strong>
          <span>${b.propertyName} • ${b.date}</span>
        </div>
        <span class="status-badge status-${b.status || "Confirmed"}">${b.status || "Confirmed"}</span>
      </div>
    `).join("")
    : `<p class="muted">No demo bookings yet. Book a visit from the main site!</p>`;

  const recentPropsEl = document.getElementById("recentPropertiesList");
  recentPropsEl.innerHTML = props.length
    ? props.slice(0, 4).map((p) => `
      <div class="mini-item">
        <div>
          <strong>${p.name}</strong>
          <span>${p.location} • ${p.bhk} BHK</span>
        </div>
        <strong>${formatINR(p.rent)}</strong>
      </div>
    `).join("")
    : `<p class="muted">No properties stored. Reset demo data in Settings.</p>`;
}

function renderPropertiesTable() {
  const tbody = document.getElementById("adminPropertiesTbody");
  const q = (document.getElementById("propSearchInput")?.value || "").toLowerCase();
  const props = getProps().filter((p) =>
    `${p.name} ${p.location} ${p.type}`.toLowerCase().includes(q)
  );

  if (!props.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="muted">No matching properties found.</td></tr>`;
    return;
  }

  tbody.innerHTML = props.map((p) => `
    <tr>
      <td>
        <div class="prop-cell">
          <img src="${p.image || FALLBACK_IMG}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'" />
          <strong>${p.name}</strong>
        </div>
      </td>
      <td>${p.location}</td>
      <td>${p.type}</td>
      <td>${p.bhk} BHK • ${p.sqft} sq.ft</td>
      <td><strong>${formatINR(p.rent)}</strong></td>
      <td>
        <button class="btn btn-outline btn-sm" data-edit="${p.id}"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-danger btn-sm" data-del-prop="${p.id}"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join("");

  tbody.querySelectorAll("[data-edit]").forEach((btn) => {
    btn.addEventListener("click", () => openEditModal(Number(btn.dataset.edit)));
  });

  tbody.querySelectorAll("[data-del-prop]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.delProp);
      const updated = getProps().filter((p) => p.id !== id);
      saveProps(updated);
      adminToast("Property deleted from LocalStorage.");
      renderAllAdmin();
    });
  });
}

function renderBookingsTable() {
  const tbody = document.getElementById("adminBookingsTbody");
  const q = (document.getElementById("bookingSearchInput")?.value || "").toLowerCase();
  const statusFilter = document.getElementById("bookingStatusFilter")?.value || "all";

  const bookings = getBookings().filter((b) => {
    const matchesText = `${b.name} ${b.ref} ${b.propertyName} ${b.email}`.toLowerCase().includes(q);
    const matchesStatus = statusFilter === "all" || (b.status || "Confirmed") === statusFilter;
    return matchesText && matchesStatus;
  });

  if (!bookings.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="muted">No demo bookings match your search.</td></tr>`;
    return;
  }

  tbody.innerHTML = bookings.map((b) => `
    <tr>
      <td><strong>${b.ref}</strong></td>
      <td>${b.name}</td>
      <td>${b.mobile}<br><small class="muted">${b.email}</small></td>
      <td>${b.propertyName}</td>
      <td>${b.date}<br><small class="muted">${b.time}</small></td>
      <td>
        <select class="booking-status-sel" data-status-id="${b.id}">
          <option value="Confirmed" ${(b.status || "Confirmed") === "Confirmed" ? "selected" : ""}>Confirmed</option>
          <option value="Completed" ${b.status === "Completed" ? "selected" : ""}>Completed</option>
          <option value="Cancelled" ${b.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
        </select>
      </td>
      <td>
        <button class="btn btn-danger btn-sm" data-del-book="${b.id}"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join("");

  tbody.querySelectorAll(".booking-status-sel").forEach((sel) => {
    sel.addEventListener("change", () => {
      const id = Number(sel.dataset.statusId);
      const list = getBookings().map((b) => (b.id === id ? { ...b, status: sel.value } : b));
      saveBookings(list);
      adminToast("Booking status updated.");
      renderStatsAndOverview();
    });
  });

  tbody.querySelectorAll("[data-del-book]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.delBook);
      saveBookings(getBookings().filter((b) => b.id !== id));
      adminToast("Demo booking deleted.");
      renderAllAdmin();
    });
  });
}

function renderCustomersTable() {
  const tbody = document.getElementById("adminCustomersTbody");
  const bookings = getBookings();
  const seen = new Map();
  bookings.forEach((b) => {
    if (!seen.has(b.email)) seen.set(b.email, b);
  });

  const customers = [...seen.values()];
  if (!customers.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="muted">No customer inquiries recorded yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = customers.map((c) => `
    <tr>
      <td><strong>${c.name}</strong></td>
      <td>${c.email}</td>
      <td>${c.mobile}</td>
      <td>${c.propertyName}</td>
    </tr>
  `).join("");
}

/* ==========================================================================
   Add / Edit Property Modal
   ========================================================================== */
function openEditModal(id = null) {
  const modal = document.getElementById("propFormModal");
  const title = document.getElementById("propModalTitle");
  const form = document.getElementById("adminPropForm");
  form.reset();

  if (id) {
    const prop = getProps().find((p) => p.id === id);
    if (!prop) return;
    title.textContent = "Edit Property Details";
    document.getElementById("editPropId").value = prop.id;
    document.getElementById("aPropName").value = prop.name;
    document.getElementById("aPropLocation").value = prop.location;
    document.getElementById("aPropRent").value = prop.rent;
    document.getElementById("aPropType").value = prop.type;
    document.getElementById("aPropBhk").value = prop.bhk;
    document.getElementById("aPropFurnish").value = prop.furnishing;
    document.getElementById("aPropBath").value = prop.bathrooms || 2;
    document.getElementById("aPropSqft").value = prop.sqft || 1200;
    document.getElementById("aPropImage").value = prop.image || "";
    document.getElementById("aPropDesc").value = prop.description || "";
  } else {
    title.textContent = "Add New Demo Property";
    document.getElementById("editPropId").value = "";
  }

  modal.hidden = false;
}

function initAdminFormsAndFilters() {
  document.getElementById("openAddPropModal")?.addEventListener("click", () => openEditModal(null));
  const closeModal = () => (document.getElementById("propFormModal").hidden = true);
  document.getElementById("closePropModal")?.addEventListener("click", closeModal);
  document.getElementById("cancelPropModal")?.addEventListener("click", closeModal);

  document.getElementById("adminPropForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("editPropId").value;
    const name = document.getElementById("aPropName").value.trim();
    const location = document.getElementById("aPropLocation").value.trim();
    const rent = Number(document.getElementById("aPropRent").value);
    const type = document.getElementById("aPropType").value;
    const bhk = Number(document.getElementById("aPropBhk").value);
    const furnishing = document.getElementById("aPropFurnish").value;
    const bathrooms = Number(document.getElementById("aPropBath").value);
    const sqft = Number(document.getElementById("aPropSqft").value);
    const image = document.getElementById("aPropImage").value.trim() ||
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80";
    const description = document.getElementById("aPropDesc").value.trim();

    let list = getProps();
    if (editId) {
      list = list.map((p) =>
        p.id === Number(editId)
          ? { ...p, name, location, rent, type, bhk, furnishing, bathrooms, sqft, image, description }
          : p
      );
      adminToast("Property updated!");
    } else {
      list.unshift({
        id: Date.now(),
        name,
        location,
        city: location.split(",").pop().trim(),
        area: location.split(",")[0].trim(),
        address: location,
        rent,
        type,
        bhk,
        bathrooms,
        sqft,
        furnishing,
        category: type === "Villa" ? "Luxury Villas" : "Modern Apartments",
        owner: "Admin Demo Host",
        ownerPhone: "+91 98450 00000",
        lat: 12.9716,
        lng: 77.5946,
        image,
        gallery: [image],
        amenities: ["Power Backup", "Parking", "24/7 Water"],
        description,
        createdAt: Date.now()
      });
      adminToast("New demo property added!");
    }

    saveProps(list);
    closeModal();
    renderAllAdmin();
  });

  document.getElementById("propSearchInput")?.addEventListener("input", renderPropertiesTable);
  document.getElementById("bookingSearchInput")?.addEventListener("input", renderBookingsTable);
  document.getElementById("bookingStatusFilter")?.addEventListener("change", renderBookingsTable);

  document.getElementById("resetDemoDataBtn")?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.PROPERTIES);
    adminToast("Default properties will reload when you visit the main site (or refresh).");
  });

  document.getElementById("clearBookingsBtn")?.addEventListener("click", () => {
    saveBookings([]);
    adminToast("All demo bookings cleared.");
    renderAllAdmin();
  });
}

function renderAllAdmin() {
  renderStatsAndOverview();
  renderPropertiesTable();
  renderBookingsTable();
  renderCustomersTable();
}

document.addEventListener("DOMContentLoaded", () => {
  initAdminTheme();
  initLogin();
  initNavigation();
  initAdminFormsAndFilters();
  checkAuth();
});
