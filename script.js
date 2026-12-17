const STORAGE_KEY = "qltq_quang_ninh_full_v1";

const DEFAULT_STATE = {
  isLoggedIn: false,
  filterByAdminArea: false,
  admins: [
    {
      id: 1,
      name: "Trần Văn Nam",
      area: "Hạ Long - Cẩm Phả",
      role: "Quản trị viên hệ thống",
      password: "123",
      locked: false
    },
    {
      id: 2,
      name: "Lê Hoàng Minh",
      area: "Uông Bí - Đông Triều",
      role: "Điều phối sự cố",
      password: "123",
      locked: false
    },
    {
      id: 3,
      name: "Nguyễn Đức Anh",
      area: "Hạ Long - Cẩm Phả",
      role: "Kỹ thuật viên tuyến",
      password: "123",
      locked: false
    }
  ],
  activeAdminId: 1,
  routes: [
    { id: 1, code: "TCQ-QN01", name: "Tuyến Hạ Long - Cẩm Phả", area: "Hạ Long - Cẩm Phả", length: 25.5, type: "96FO", standard: "G.652D", totalFibers: 96, usedFibers: 84, status: "Sự cố" },
    { id: 2, code: "TCQ-QN02", name: "Tuyến Hạ Long - Uông Bí", area: "Hạ Long - Cẩm Phả", length: 42.0, type: "48FO", standard: "G.652D", totalFibers: 48, usedFibers: 26, status: "Bình thường" },
    { id: 3, code: "TCQ-QN03", name: "Tuyến Uông Bí - Đông Triều", area: "Uông Bí - Đông Triều", length: 28.4, type: "48FO", standard: "G.655", totalFibers: 48, usedFibers: 30, status: "Bảo trì" },
    { id: 4, code: "TCQ-QN04", name: "Tuyến Hạ Long - Bãi Cháy - Tuần Châu", area: "Hạ Long - Cẩm Phả", length: 18.6, type: "48FO", standard: "G.652D", totalFibers: 48, usedFibers: 32, status: "Bình thường" },
    { id: 5, code: "TCQ-QN05", name: "Tuyến Cẩm Phả - Cửa Ông", area: "Hạ Long - Cẩm Phả", length: 12.8, type: "96FO", standard: "G.652D", totalFibers: 96, usedFibers: 72, status: "Sự cố" },
    { id: 6, code: "TCQ-QN06", name: "Tuyến Uông Bí - Quảng Yên", area: "Uông Bí - Đông Triều", length: 24.2, type: "48FO", standard: "G.652D", totalFibers: 48, usedFibers: 21, status: "Bảo trì" }
  ],
  nodes: [
    { id: 1, routeId: 1, name: "ODF Hạ Long", type: "ODF", lat: 20.9511, lng: 107.0448, order: 1 },
    { id: 2, routeId: 1, name: "Măng xông Cao Xanh", type: "Măng xông", lat: 20.9685, lng: 107.1250, order: 2 },
    { id: 3, routeId: 1, name: "Trạm Cẩm Phả", type: "Trạm", lat: 21.0067, lng: 107.2953, order: 3 },
    { id: 4, routeId: 2, name: "ODF Hạ Long", type: "ODF", lat: 20.9511, lng: 107.0448, order: 1 },
    { id: 5, routeId: 2, name: "Trạm Uông Bí", type: "Trạm", lat: 21.0361, lng: 106.7750, order: 2 },
    { id: 6, routeId: 3, name: "Trạm Uông Bí", type: "Trạm", lat: 21.0361, lng: 106.7750, order: 1 },
    { id: 7, routeId: 3, name: "Trạm Đông Triều", type: "Trạm", lat: 21.0836, lng: 106.5064, order: 2 },
    { id: 8, routeId: 4, name: "ODF Hạ Long - Bãi Cháy", type: "ODF", lat: 20.9511, lng: 107.0448, order: 1 },
    { id: 9, routeId: 4, name: "Măng xông Bãi Cháy", type: "Măng xông", lat: 20.9585, lng: 107.0350, order: 2 },
    { id: 10, routeId: 4, name: "Trạm Tuần Châu", type: "Trạm", lat: 20.9170, lng: 106.9910, order: 3 },
    { id: 11, routeId: 5, name: "Trạm Cẩm Phả", type: "Trạm", lat: 21.0067, lng: 107.2953, order: 1 },
    { id: 12, routeId: 5, name: "Măng xông Cửa Ông", type: "Măng xông", lat: 21.0100, lng: 107.3540, order: 2 },
    { id: 13, routeId: 6, name: "Trạm Uông Bí", type: "Trạm", lat: 21.0361, lng: 106.7750, order: 1 },
    { id: 14, routeId: 6, name: "ODF Quảng Yên", type: "ODF", lat: 20.9440, lng: 106.8020, order: 2 }
  ],
  incidents: [
    {
      id: 101,
      routeId: 1,
      desc: "Suy hao / đứt sợi quang đoạn Cao Xanh - Cẩm Phả",
      time: "06/12/2026 08:30",
      status: "Đang xử lý",
      handler: "Trần Văn Nam"
    },
    {
      id: 102,
      routeId: 5,
      desc: "Suy hao tín hiệu tại đoạn Cẩm Phả - Cửa Ông, cần kiểm tra măng xông",
      time: "07/12/2026 09:15",
      status: "Mới tiếp nhận",
      handler: "Lê Hoàng Minh"
    },
    {
      id: 103,
      routeId: 6,
      desc: "Kiểm tra chất lượng tín hiệu và vệ sinh đầu nối tại ODF Quảng Yên",
      time: "06/12/2026 14:20",
      status: "Đang xử lý",
      handler: "Nguyễn Đức Anh"
    },
    {
      id: 104,
      routeId: 4,
      desc: "Mất ổn định kết nối nhánh Bãi Cháy - Tuần Châu (đã xử lý)",
      time: "05/12/2026 10:05",
      status: "Đã khắc phục",
      handler: "Trần Văn Nam"
    }
  ],
  maintenances: [
    { id: 1, routeId: 3, date: "2026-12-10", note: "Kiểm tra suy hao định kỳ & vệ sinh ODF", status: "Đã lên lịch" }
  ],
  otdrFaultPoint: null,
  otdrRecords: [],
  inventory: [
    { id: 1, code: "VT-ODF-001", name: "Adapter SC/APC", category: "ODF / phụ kiện", unit: "cái", quantity: 24, minQuantity: 5, location: "Kho Hạ Long" },
    { id: 2, code: "VT-MX-001", name: "Măng xông 96FO", category: "Măng xông", unit: "cái", quantity: 3, minQuantity: 2, location: "Kho Cẩm Phả" },
    { id: 3, code: "VT-CAP-001", name: "Cáp quang 48FO", category: "Cáp quang", unit: "m", quantity: 1200, minQuantity: 500, location: "Kho Uông Bí" }
  ],
  transferHistory: [],
  auditLogs: [
    {
      id: 1,
      actor: "Trần Văn Nam (Quản trị viên hệ thống)",
      action: "Khởi tạo hệ thống giám sát tuyến cáp quang Quảng Ninh",
      time: "07/12/2026 08:00"
    }
  ]
};

const ROLE_PERMISSIONS = {
  "Quản trị viên hệ thống": {
    canManageRoutes: true,
    canDeleteRoutes: true,
    canManageNodes: true,
    canDeleteNodes: true,
    canManageIncidents: true,
    canManageInventory: true,
    canManageAdmins: true,
    summary: "Toàn quyền quản lý tuyến cáp, điểm nút, sự cố, đo OTDR và tài khoản Admin."
  },
  "Điều phối sự cố": {
    canManageRoutes: false,
    canDeleteRoutes: false,
    canManageNodes: false,
    canDeleteNodes: false,
    canManageIncidents: true,
    canManageInventory: false,
    canManageAdmins: false,
    summary: "Chuyên trách giám sát bản đồ, tiếp nhận/cập nhật sự cố, đo OTDR và đổi trạng thái tuyến."
  },
  "Kỹ thuật viên tuyến": {
    canManageRoutes: false,
    canDeleteRoutes: false,
    canManageNodes: true,
    canDeleteNodes: false,
    canManageIncidents: true,
    canManageInventory: true,
    canManageAdmins: false,
    summary: "Chuyên trách ghim/cập nhật điểm nút hiện trường, đo OTDR, bảo trì và xử lý sự cố."
  },
  "Giám sát viên": {
    canManageRoutes: false,
    canDeleteRoutes: false,
    canManageNodes: false,
    canDeleteNodes: false,
    canManageIncidents: true,
    canManageInventory: false,
    canManageAdmins: false,
    summary: "Theo dõi hoạt động, tiếp nhận và cập nhật trạng thái sự cố; không được sửa tuyến, điểm nút hoặc quản lý tài khoản."
  },
  "Nhân viên": {
    canManageRoutes: false,
    canDeleteRoutes: false,
    canManageNodes: false,
    canDeleteNodes: false,
    canManageIncidents: false,
    canManageInventory: false,
    canManageAdmins: false,
    summary: "Chỉ xem thông tin bản đồ, tuyến cáp, điểm nút, sự cố và báo cáo; không được thay đổi dữ liệu quản lý."
  }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const savedState = { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
    savedState.otdrRecords = Array.isArray(savedState.otdrRecords) ? savedState.otdrRecords : [];
    savedState.inventory = Array.isArray(savedState.inventory) ? savedState.inventory : structuredClone(DEFAULT_STATE.inventory);
    // Bổ sung bộ dữ liệu minh họa mới cho người dùng đã có dữ liệu lưu cục bộ.
    // Chỉ chạy một lần để không tự thêm lại nếu người quản trị chủ động xóa bản ghi mẫu.
    if (!savedState.demoNetworkDataVersion) {
      const defaults = structuredClone(DEFAULT_STATE);
      const existingRouteCodes = new Set((savedState.routes || []).map((r) => r.code));
      defaults.routes.filter((r) => ["TCQ-QN04", "TCQ-QN05", "TCQ-QN06"].includes(r.code) && !existingRouteCodes.has(r.code))
        .forEach((r) => savedState.routes.push(r));

      const existingNodeIds = new Set((savedState.nodes || []).map((n) => n.id));
      defaults.nodes.filter((n) => n.id >= 8 && n.id <= 14 && !existingNodeIds.has(n.id))
        .forEach((n) => savedState.nodes.push(n));

      const existingIncidentIds = new Set((savedState.incidents || []).map((i) => i.id));
      defaults.incidents.filter((i) => [102, 103, 104].includes(i.id) && !existingIncidentIds.has(i.id))
        .forEach((i) => savedState.incidents.push(i));

      savedState.demoNetworkDataVersion = 1;
    }
    // Trạng thái đăng nhập chỉ tồn tại trong phiên hiện tại; tải lại trang phải đăng nhập lại.
    savedState.isLoggedIn = false;
    return savedState;
  } catch {
    const initialState = structuredClone(DEFAULT_STATE);
    initialState.isLoggedIn = false;
    return initialState;
  }
}

let state = loadState();
let selectedRouteId = state.routes[0] ? state.routes[0].id : null;
let pinModeEnabled = false;
let measureModeEnabled = false;
let measurePoints = [];
let map = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getCurrentAdmin() {
  return state.admins.find((a) => a.id === state.activeAdminId) || state.admins[0];
}

function getPermissions() {
  const admin = getCurrentAdmin();
  return ROLE_PERMISSIONS[admin?.role] || ROLE_PERMISSIONS["Kỹ thuật viên tuyến"];
}

function getScopedRoutes() {
  const admin = getCurrentAdmin();
  if (!state.filterByAdminArea || !admin) return state.routes;
  const kw = (admin.area || "").toLowerCase().trim();
  const matched = state.routes.filter((r) => (r.area || "").toLowerCase().includes(kw));
  return matched.length ? matched : [];
}

function getScopedNodes() {
  const allowedIds = new Set(getScopedRoutes().map((r) => r.id));
  return state.nodes.filter((n) => allowedIds.has(n.routeId));
}

function getScopedIncidents() {
  const allowedIds = new Set(getScopedRoutes().map((r) => r.id));
  return state.incidents.filter((i) => allowedIds.has(i.routeId));
}

function addAuditLog(actionText) {
  const admin = getCurrentAdmin();
  state.auditLogs.unshift({
    id: Date.now() + Math.random(),
    actor: admin ? `${admin.name} (${admin.role})` : "Admin",
    action: actionText,
    time: new Date().toLocaleString("vi-VN")
  });
  if (state.auditLogs.length > 80) state.auditLogs.length = 80;
}

function showToast(message) {
  const el = document.getElementById("toastNotice");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

// LOGIN / LOGOUT
function renderLoginSelect() {
  const select = document.getElementById("loginAdminSelect");
  select.innerHTML = state.admins
    .map((a) => `<option value="${a.id}">${a.name} — ${a.role}${a.locked ? " (Đã khóa)" : ""}</option>`)
    .join("");
  select.value = String(state.activeAdminId);
  updateLoginPreview();
}

function updateLoginPreview() {
  const id = Number(document.getElementById("loginAdminSelect").value);
  const admin = state.admins.find((a) => a.id === id);
  document.getElementById("loginErrorMsg").textContent = "";
  if (!admin) return;
  document.getElementById("loginAdminPreview").innerHTML =
    `<b>Vai trò:</b> ${admin.role}<br/><b>Khu vực phụ trách:</b> ${admin.area}`;
}

document.getElementById("loginAdminSelect").addEventListener("change", updateLoginPreview);

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = Number(document.getElementById("loginAdminSelect").value);
  const inputPass = document.getElementById("loginPassword").value;
  const admin = state.admins.find((a) => a.id === id);

  if (!admin || inputPass !== admin.password) {
    document.getElementById("loginErrorMsg").textContent =
      "Không đúng mật khẩu vui lòng kiểm tra lại!";
    return;
  }

  if (admin.locked) {
    document.getElementById("loginErrorMsg").textContent =
      "Tài khoản này đang bị khóa. Vui lòng liên hệ Quản trị viên hệ thống!";
    return;
  }

  document.getElementById("loginErrorMsg").textContent = "";
  document.getElementById("loginPassword").value = "";
  state.activeAdminId = admin.id;
  state.isLoggedIn = true;
  addAuditLog(`Đăng nhập thành công vào khu vực ${admin.area}`);
  saveState();
  applyAuthView();
  showToast(`Chào mừng ${admin.name} (${admin.role})`);
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  addAuditLog("Đăng xuất khỏi hệ thống");
  state.isLoggedIn = false;
  saveState();
  applyAuthView();
  showToast("Đã đăng xuất");
});

function applyAuthView() {
  const loginScreen = document.getElementById("loginScreen");
  const appShell = document.getElementById("appShell");

  if (state.isLoggedIn) {
    loginScreen.classList.add("hidden");
    appShell.classList.remove("hidden");
    if (!map) {
      initMap();
    } else {
      setTimeout(() => map.resize(), 120);
    }
    renderAll();
    if (selectedRouteId) showRouteDetail(selectedRouteId);
  } else {
    loginScreen.classList.remove("hidden");
    appShell.classList.add("hidden");
    renderLoginSelect();
  }
}

// HAVERSINE DISTANCE (KM)
function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// MAPLIBRE GL JS (CartoDB Voyager + Labels + Tên điểm nút trên cả Đường phố & Vệ tinh)
function initMap() {
  map = new maplibregl.Map({
    container: "map",
    center: [107.05, 21.0],
    zoom: 9.2,
    style: {
      version: 8,
      projection: { type: "globe" },
      sources: {
        carto: {
          type: "raster",
          tiles: [
            "https://a.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png",
            "https://b.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png"
          ],
          tileSize: 256,
          attribution: "&copy; OpenStreetMap &copy; CARTO"
        },
        esri: {
          type: "raster",
          tiles: [
            "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          ],
          tileSize: 256,
          attribution: "Tiles &copy; Esri"
        },
        labels: {
          type: "raster",
          tiles: [
            "https://a.basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}.png",
            "https://b.basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}.png"
          ],
          tileSize: 256,
          attribution: "&copy; CARTO"
        },
        // Lớp tên địa danh riêng của Esri, phủ lên ảnh vệ tinh.
        esriPlaces: {
          type: "raster",
          tiles: [
            "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
          ],
          tileSize: 256,
          attribution: "&copy; Esri, HERE, Garmin, (c) OpenStreetMap contributors"
        }
      },
      layers: [
        { id: "carto-layer", type: "raster", source: "carto", layout: { visibility: "visible" } },
        { id: "esri-layer", type: "raster", source: "esri", layout: { visibility: "none" } },
        // Tên địa danh Carto dùng cho nền đường phố.
        { id: "labels-layer", type: "raster", source: "labels", layout: { visibility: "visible" } },
        // Tên địa danh Esri chỉ bật khi chọn nền vệ tinh.
        { id: "esri-places-layer", type: "raster", source: "esriPlaces", layout: { visibility: "none" } }
      ]
    }
  });

  map.addControl(new maplibregl.NavigationControl());

  map.on("load", () => {
    map.addSource("routes-src", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    map.addSource("nodes-src", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    map.addSource("otdr-src", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    map.addSource("measure-src", { type: "geojson", data: { type: "FeatureCollection", features: [] } });

    map.addLayer({
      id: "routes-layer",
      type: "line",
      source: "routes-src",
      paint: {
        "line-color": ["get", "color"],
        "line-width": ["case", ["get", "isSelected"], 6, 4]
      }
    });

    map.addLayer({
      id: "measure-layer",
      type: "line",
      source: "measure-src",
      paint: {
        "line-color": "#0284c7",
        "line-width": 3,
        "line-dasharray": [2, 2]
      }
    });

    map.addLayer({
      id: "nodes-layer",
      type: "circle",
      source: "nodes-src",
      paint: {
        "circle-radius": ["case", ["get", "isSelected"], 8, 6],
        "circle-color": ["get", "color"],
        "circle-stroke-width": 2,
        "circle-stroke-color": "#ffffff"
      }
    });

    map.addLayer({
      id: "nodes-label-layer",
      type: "symbol",
      source: "nodes-src",
      layout: {
        "text-field": ["get", "name"],
        "text-size": 12,
        "text-offset": [0, -1.3],
        "text-anchor": "bottom",
        "text-allow-overlap": false
      },
      paint: {
        "text-color": "#0f172a",
        "text-halo-color": "#ffffff",
        "text-halo-width": 2
      }
    });

    map.addLayer({
      id: "otdr-layer",
      type: "circle",
      source: "otdr-src",
      paint: {
        "circle-radius": 9,
        "circle-color": "#dc2626",
        "circle-stroke-width": 3,
        "circle-stroke-color": "#fef08a"
      }
    });

    map.on("click", "routes-layer", (e) => {
      if (pinModeEnabled || measureModeEnabled) return;
      const routeId = e.features[0].properties.routeId;
      selectedRouteId = routeId;
      showRouteDetail(routeId);
      renderMapFeatures();
    });

    map.on("click", "nodes-layer", (e) => {
      if (pinModeEnabled || measureModeEnabled) return;
      const props = e.features[0].properties;
      selectedRouteId = props.routeId;
      showRouteDetail(props.routeId);
      renderMapFeatures();
      new maplibregl.Popup()
        .setLngLat(e.lngLat)
        .setHTML(`<b>${props.name}</b><br/>Loại: ${props.type}<br/>Tuyến: ${props.routeName}`)
        .addTo(map);
    });

    map.on("click", "otdr-layer", (e) => {
      const p = e.features[0].properties;
      new maplibregl.Popup()
        .setLngLat(e.lngLat)
        .setHTML(`<b>Điểm nghi ngờ đứt/suy hao (OTDR)</b><br/>Tuyến: ${p.routeCode}<br/>Vị trí: ${p.distKm} km | Suy hao: ${p.lossDb} dB`)
        .addTo(map);
    });

    map.on("click", (e) => {
      const lat = Number(e.lngLat.lat.toFixed(4));
      const lng = Number(e.lngLat.lng.toFixed(4));

      if (measureModeEnabled) {
        measurePoints.push([lng, lat]);
        if (measurePoints.length === 2) {
          const dist = haversineKm(measurePoints[0][1], measurePoints[0][0], measurePoints[1][1], measurePoints[1][0]);
          showToast(`Khoảng cách đo được: ${dist.toFixed(2)} km`);
          renderMapFeatures();
          measurePoints = [];
        } else {
          showToast("Đã chọn điểm 1. Click điểm 2 để đo khoảng cách...");
        }
        return;
      }

      if (!pinModeEnabled) return;
      if (!getPermissions().canManageNodes) {
        showToast("Vai trò hiện tại không có quyền thêm điểm nút");
        return;
      }

      const scopedRoutes = getScopedRoutes();
      const targetRouteId = selectedRouteId || (scopedRoutes[0] && scopedRoutes[0].id);

      resetNodeForm();
      if (targetRouteId) {
        document.getElementById("nRouteId").value = String(targetRouteId);
        const count = state.nodes.filter((n) => n.routeId === targetRouteId).length;
        document.getElementById("nOrder").value = count + 1;
      }
      document.getElementById("nLat").value = lat;
      document.getElementById("nLng").value = lng;
      document.getElementById("nName").value = `Điểm nút mới (${lat}, ${lng})`;

      switchTab("nodesTab");
      document.getElementById("nName").focus();
      showToast(`Đã lấy tọa độ ${lat}, ${lng}`);
    });

    renderMapFeatures();
  });
}

function getStatusColor(status) {
  if (status === "Sự cố") return "#dc2626";
  if (status === "Bảo trì") return "#d97706";
  return "#16a34a";
}

function getStatusBadge(status) {
  if (status === "Sự cố") return `<span class="badge badge-err">${status}</span>`;
  if (status === "Bảo trì") return `<span class="badge badge-warn">${status}</span>`;
  return `<span class="badge badge-ok">${status}</span>`;
}

function renderMapFeatures() {
  if (!map || !map.getSource("routes-src")) return;

  const routeFilter = document.getElementById("mapFilterRoute").value;
  const statusFilter = document.getElementById("mapFilterStatus").value;
  const scopedRoutes = getScopedRoutes();

  const visibleRoutes = scopedRoutes.filter((r) => {
    const matchR = routeFilter === "ALL" || String(r.id) === routeFilter;
    const matchS = statusFilter === "ALL" || r.status === statusFilter;
    return matchR && matchS;
  });

  const routeFeatures = [];
  const nodeFeatures = [];

  visibleRoutes.forEach((route) => {
    const rNodes = state.nodes.filter((n) => n.routeId === route.id).sort((a, b) => a.order - b.order);
    const isSelected = route.id === selectedRouteId;
    const color = getStatusColor(route.status);

    if (rNodes.length >= 2) {
      routeFeatures.push({
        type: "Feature",
        properties: { routeId: route.id, color, isSelected },
        geometry: { type: "LineString", coordinates: rNodes.map((n) => [n.lng, n.lat]) }
      });
    }

    rNodes.forEach((node) => {
      nodeFeatures.push({
        type: "Feature",
        properties: {
          routeId: route.id,
          routeName: route.name,
          name: node.name,
          type: node.type,
          color: isSelected ? color : "#0f172a",
          isSelected
        },
        geometry: { type: "Point", coordinates: [node.lng, node.lat] }
      });
    });
  });

  map.getSource("routes-src").setData({ type: "FeatureCollection", features: routeFeatures });
  map.getSource("nodes-src").setData({ type: "FeatureCollection", features: nodeFeatures });

  const otdrFeatures = state.otdrFaultPoint
    ? [{
        type: "Feature",
        properties: state.otdrFaultPoint,
        geometry: { type: "Point", coordinates: [state.otdrFaultPoint.lng, state.otdrFaultPoint.lat] }
      }]
    : [];
  map.getSource("otdr-src").setData({ type: "FeatureCollection", features: otdrFeatures });

  const measureFeatures = measurePoints.length === 2
    ? [{ type: "Feature", geometry: { type: "LineString", coordinates: measurePoints } }]
    : [];
  map.getSource("measure-src").setData({ type: "FeatureCollection", features: measureFeatures });

  const hintEl = document.getElementById("mapHintBar");
  if (pinModeEnabled) {
    hintEl.textContent = "Đang bật chế độ GHIM ĐIỂM NÚT: Click vào vị trí trên bản đồ để tạo điểm nút mới.";
  } else if (measureModeEnabled) {
    hintEl.textContent = "Đang bật chế độ ĐO KHOẢNG CÁCH: Click 2 điểm bất kỳ trên bản đồ để tính khoảng cách (km).";
  } else {
    hintEl.textContent = "";
  }
}

function showRouteDetail(routeId) {
  const route = getScopedRoutes().find((r) => r.id === routeId) || getScopedRoutes()[0];
  if (!route) {
    document.getElementById("routeDetail").innerHTML = `
      <h3>Thông tin tuyến cáp</h3>
      <p style="color:var(--muted); font-size:14px;">Không có tuyến cáp nào trong phạm vi hiển thị.</p>
    `;
    return;
  }

  selectedRouteId = route.id;
  const perms = getPermissions();
  const rNodes = state.nodes.filter((n) => n.routeId === route.id).sort((a, b) => a.order - b.order);
  const rIncidents = state.incidents.filter((i) => i.routeId === route.id);
  const freeFibers = (route.totalFibers || 48) - (route.usedFibers || 0);

  document.getElementById("routeDetail").innerHTML = `
    <h3>${route.code} — ${route.name}</h3>
    <div class="detail-row"><span>Khu vực:</span> <b>${route.area || "Chưa cập nhật"}</b></div>
    <div class="detail-row"><span>Trạng thái:</span> ${getStatusBadge(route.status)}</div>
    <div class="detail-row"><span>Chiều dài:</span> <b>${route.length} km</b></div>
    <div class="detail-row"><span>Loại cáp:</span> <b>${route.type} (${route.standard || "G.652D"})</b></div>
    <div class="detail-row"><span>Sợi quang:</span> <b>${route.usedFibers || 0}/${route.totalFibers || 48}</b> (Dự phòng: <b>${freeFibers}</b>)</div>

    <div class="detail-actions">
      ${perms.canManageRoutes ? `<button type="button" class="btn-sm" onclick="startEditRoute(${route.id})">Sửa tuyến</button>` : ""}
      <button type="button" class="btn-sm" onclick="quickReportIncident(${route.id})">+ Báo sự cố</button>
      <button type="button" class="btn-sm" onclick="focusSingleRoute(${route.id})">Zoom tuyến</button>
    </div>

    <hr style="margin:12px 0; border:none; border-top:1px solid var(--border);" />
    <h4 style="font-size:14px; margin-bottom:8px;">Điểm nút theo thứ tự (${rNodes.length})</h4>
    <ul style="padding-left:18px; font-size:13px; margin-bottom:12px;">
      ${rNodes.map((n) => `<li>#${n.order} <b>${n.name}</b> (${n.type})</li>`).join("") || "<li>Chưa có điểm nút</li>"}
    </ul>
    <h4 style="font-size:14px; margin-bottom:8px;">Sự cố liên quan (${rIncidents.length})</h4>
    <ul style="padding-left:18px; font-size:13px;">
      ${rIncidents.map((i) => `<li>${i.desc} — <b>${i.status}</b></li>`).join("") || "<li>Không có sự cố</li>"}
    </ul>
  `;
}

function focusSingleRoute(routeId) {
  const rNodes = state.nodes.filter((n) => n.routeId === routeId);
  if (rNodes.length && map) {
    const bounds = new maplibregl.LngLatBounds();
    rNodes.forEach((n) => bounds.extend([n.lng, n.lat]));
    map.fitBounds(bounds, { padding: 50, maxZoom: 12 });
  }
}

function quickReportIncident(routeId) {
  switchTab("incidentsTab");
  document.getElementById("iRouteId").value = String(routeId);
  document.getElementById("iDesc").focus();
}

function syncRouteStatusFromIncidents(routeId) {
  const openIncidents = state.incidents.filter((i) => i.routeId === routeId && i.status !== "Đã khắc phục");
  const route = state.routes.find((r) => r.id === routeId);
  if (!route) return;
  if (openIncidents.length > 0) route.status = "Sự cố";
  else if (route.status === "Sự cố") route.status = "Bình thường";
}

function applyRoleAndAreaUI() {
  const admin = getCurrentAdmin();
  const perms = getPermissions();

  document.getElementById("areaScopeToggle").checked = Boolean(state.filterByAdminArea);
  document.getElementById("topbarUserName").textContent = admin.name;
  document.getElementById("topbarUserRole").textContent = `${admin.role} • ${admin.area}`;
  document.getElementById("userAvatar").textContent = admin.name.trim().charAt(0).toUpperCase();

  document.getElementById("rolePermissionBanner").innerHTML =
    `<b>${admin.name}</b> — <b>${admin.role}</b> (Khu vực phụ trách: <b>${admin.area}</b>): ${perms.summary}`;

  document.getElementById("routeFormCard").classList.toggle("hidden", !perms.canManageRoutes);
  document.getElementById("nodeFormCard").classList.toggle("hidden", !perms.canManageNodes);
  document.getElementById("addAdminCard").classList.toggle("hidden", !perms.canManageAdmins);
  document.getElementById("togglePinModeBtn").disabled = !perms.canManageNodes;
}

function renderAdminsSection() {
  const perms = getPermissions();
  document.getElementById("adminsTableBody").innerHTML = state.admins
    .map(
      (a) => `
      <tr>
        <td><b>${a.name}</b> ${state.isLoggedIn && a.id === state.activeAdminId ? '<span class="badge badge-ok">Đang đăng nhập</span>' : ""}</td>
        <td>${a.area}</td>
        <td>${a.role}</td>
        <td>${a.locked
          ? '<span class="badge badge-err">Đã khóa</span>'
          : state.isLoggedIn && a.id === state.activeAdminId
            ? '<span class="badge badge-ok">Đang hoạt động</span>'
            : '<span class="badge" style="background:#e5e7eb;color:#4b5563;">Không hoạt động</span>'}</td>
        <td>
          ${perms.canManageAdmins
              ? `<button class="btn-sm" onclick="openTransferAdmin(${a.id})">Điều chuyển</button>
                 ${a.id !== state.activeAdminId ? `<button class="btn-sm" onclick="toggleAdminLock(${a.id})">${a.locked ? "Mở khóa" : "Khóa"}</button>
                 <button class="btn-sm btn-danger" onclick="deleteAdmin(${a.id})">Xóa</button>` : ""}`
              : `<span style="color:var(--muted);font-size:12px;">—</span>`
          }
        </td>
      </tr>
    `
    )
    .join("");

  const historyEl = document.getElementById("transferHistoryList");
  if (historyEl) {
    historyEl.innerHTML = (state.transferHistory || []).length
      ? state.transferHistory.map((item) => `
          <li class="audit-item">
            <div><b>${item.name}</b>: ${item.fromArea} → <b>${item.toArea}</b></div>
            <div>${item.reason || "Không ghi rõ lý do"}</div>
            <div class="audit-time">Hiệu lực: ${item.effectiveDate} • Thực hiện bởi: ${item.actor} • ${item.time}</div>
          </li>`).join("")
      : '<li class="audit-item">Chưa có lịch sử điều chuyển.</li>';
  }

  document.getElementById("auditLogList").innerHTML = state.auditLogs
    .map(
      (log) => `
      <li class="audit-item">
        <div><b>${log.actor}:</b> ${log.action}</div>
        <div class="audit-time">${log.time}</div>
      </li>
    `
    )
    .join("");
}

function openTransferAdmin(id) {
  if (!getPermissions().canManageAdmins) return;
  const target = state.admins.find((a) => a.id === id);
  if (!target) return;
  const select = document.getElementById("transferAdminArea");
  const areas = [...new Set(state.routes.map((r) => (r.area || "").trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, "vi"));
  select.innerHTML = areas.map((area) => `<option value="${area}">${area}</option>`).join("");
  if (target.area && !areas.includes(target.area)) {
    select.insertAdjacentHTML("beforeend", `<option value="${target.area}">${target.area} (khu vực hiện tại)</option>`);
  }
  select.value = areas.includes(target.area) ? target.area : (areas[0] || target.area);
  document.getElementById("transferAdminId").value = String(id);
  document.getElementById("transferAdminName").textContent = `${target.name} — ${target.area}`;
  document.getElementById("transferReason").value = "";
  document.getElementById("transferEffectiveDate").value = new Date().toISOString().slice(0, 10);
  document.getElementById("transferAdminModal").classList.remove("hidden");
}

function closeTransferAdmin() {
  document.getElementById("transferAdminModal").classList.add("hidden");
}

function submitTransferAdmin(event) {
  event.preventDefault();
  if (!getPermissions().canManageAdmins) return;
  const id = Number(document.getElementById("transferAdminId").value);
  const target = state.admins.find((a) => a.id === id);
  const newArea = document.getElementById("transferAdminArea").value;
  const reason = document.getElementById("transferReason").value.trim();
  const effectiveDate = document.getElementById("transferEffectiveDate").value;
  if (!target || !newArea || !effectiveDate) return;
  if (target.area === newArea) {
    showToast("Nhân sự đang thuộc khu vực này.");
    return;
  }
  const oldArea = target.area;
  target.area = newArea;
  const actor = getCurrentAdmin()?.name || "Admin";
  const time = new Date().toLocaleString("vi-VN");
  state.transferHistory = state.transferHistory || [];
  state.transferHistory.unshift({ id: Date.now(), adminId: id, name: target.name, fromArea: oldArea, toArea: newArea, reason, effectiveDate, actor, time });
  addAuditLog(`Điều chuyển ${target.name}: ${oldArea} → ${newArea} (hiệu lực ${effectiveDate})`);
  closeTransferAdmin();
  renderAll();
  showToast(`Đã điều chuyển ${target.name} sang ${newArea}`);
}

function toggleAdminLock(id) {
  if (!getPermissions().canManageAdmins) return;
  const target = state.admins.find((a) => a.id === id);
  if (!target) return;
  target.locked = !target.locked;
  addAuditLog(`${target.locked ? "Khóa" : "Mở khóa"} tài khoản Admin "${target.name}"`);
  renderAll();
  showToast(`Đã ${target.locked ? "khóa" : "mở khóa"} tài khoản ${target.name}`);
}

function deleteAdmin(id) {
  if (!getPermissions().canManageAdmins) return;
  const target = state.admins.find((a) => a.id === id);
  state.admins = state.admins.filter((a) => a.id !== id);
  if (target) addAuditLog(`Xóa tài khoản Admin "${target.name}"`);
  renderAll();
  showToast("Đã xóa tài khoản Admin");
}

function renderStats() {
  const scopedRoutes = getScopedRoutes();
  const scopedNodes = getScopedNodes();
  const scopedIncidents = getScopedIncidents();
  const openIncidents = scopedIncidents.filter((i) => i.status !== "Đã khắc phục").length;

  document.getElementById("statRoutes").textContent = scopedRoutes.length;
  document.getElementById("statNodes").textContent = scopedNodes.length;
  document.getElementById("statErr").textContent = scopedRoutes.filter((r) => r.status === "Sự cố").length;
  document.getElementById("statIncidents").textContent = openIncidents;
  document.getElementById("topbarAlertCount").textContent = openIncidents;
}

function renderRouteSelects() {
  const scopedRoutes = getScopedRoutes();
  const options = scopedRoutes
    .map((r) => `<option value="${r.id}">${r.code} - ${r.name} (${r.area || ""})</option>`)
    .join("");
  document.getElementById("nRouteId").innerHTML = options;
  document.getElementById("iRouteId").innerHTML = options;
  document.getElementById("otdrRouteId").innerHTML = options;
  document.getElementById("mRouteId").innerHTML = options;

  const mapFilter = document.getElementById("mapFilterRoute");
  const curMapVal = mapFilter.value;
  mapFilter.innerHTML = `<option value="ALL">Tất cả tuyến cáp</option>${options}`;
  if ([...mapFilter.options].some((o) => o.value === curMapVal)) mapFilter.value = curMapVal;

  const nodeFilter = document.getElementById("filterNodeByRoute");
  const curNodeVal = nodeFilter.value;
  nodeFilter.innerHTML = `<option value="ALL">Lọc theo tất cả tuyến</option>${options}`;
  if ([...nodeFilter.options].some((o) => o.value === curNodeVal)) nodeFilter.value = curNodeVal;
}

function resetRouteForm() {
  const admin = getCurrentAdmin();
  document.getElementById("editRouteId").value = "";
  document.getElementById("routeFormTitle").textContent = "Thêm tuyến cáp mới";
  document.getElementById("submitRouteBtn").textContent = "+ Thêm tuyến";
  document.getElementById("cancelEditRouteBtn").style.display = "none";
  document.getElementById("addRouteForm").reset();
  document.getElementById("rTotalFibers").value = 48;
  document.getElementById("rUsedFibers").value = 24;
  if (admin) document.getElementById("rArea").value = admin.area;
}

function startEditRoute(id) {
  if (!getPermissions().canManageRoutes) {
    showToast("Vai trò hiện tại không có quyền sửa tuyến cáp");
    return;
  }
  const r = state.routes.find((item) => item.id === id);
  if (!r) return;
  switchTab("routesTab");
  document.getElementById("editRouteId").value = String(r.id);
  document.getElementById("rCode").value = r.code;
  document.getElementById("rName").value = r.name;
  document.getElementById("rArea").value = r.area || "";
  document.getElementById("rLength").value = r.length;
  document.getElementById("rType").value = r.type;
  document.getElementById("rStandard").value = r.standard || "G.652D";
  document.getElementById("rTotalFibers").value = r.totalFibers || 48;
  document.getElementById("rUsedFibers").value = r.usedFibers || 24;
  document.getElementById("rStatus").value = r.status;
  document.getElementById("routeFormTitle").textContent = `Chỉnh sửa tuyến ${r.code}`;
  document.getElementById("submitRouteBtn").textContent = "Lưu cập nhật";
  document.getElementById("cancelEditRouteBtn").style.display = "inline-block";
}

function renderRoutesTable() {
  const perms = getPermissions();
  const keyword = document.getElementById("searchRoute").value.toLowerCase().trim();
  const statusFilter = document.getElementById("filterRouteStatus").value;
  const filtered = getScopedRoutes().filter((r) => {
    const matchKw =
      r.code.toLowerCase().includes(keyword) ||
      r.name.toLowerCase().includes(keyword) ||
      (r.area || "").toLowerCase().includes(keyword);
    const matchSt = statusFilter === "ALL" || r.status === statusFilter;
    return matchKw && matchSt;
  });

  document.getElementById("routesTableBody").innerHTML = filtered
    .map((r) => {
      const total = r.totalFibers || 48;
      const used = r.usedFibers || 0;
      const free = total - used;
      const lowWarn = free <= 12 ? ` <span class="badge badge-warn">Dự phòng thấp (${free})</span>` : "";
      return `
      <tr>
        <td><b>${r.code}</b></td>
        <td>${r.name}</td>
        <td>${r.area || "—"}</td>
        <td>${r.length} km</td>
        <td>${r.type} (${r.standard || "G.652D"}) • ${used}/${total} sợi${lowWarn}</td>
        <td>${getStatusBadge(r.status)}</td>
        <td>
          <select onchange="changeRouteStatus(${r.id}, this.value)">
            <option value="Bình thường" ${r.status === "Bình thường" ? "selected" : ""}>Bình thường</option>
            <option value="Bảo trì" ${r.status === "Bảo trì" ? "selected" : ""}>Bảo trì</option>
            <option value="Sự cố" ${r.status === "Sự cố" ? "selected" : ""}>Sự cố</option>
          </select>
          ${perms.canManageRoutes ? `<button class="btn-sm" onclick="startEditRoute(${r.id})">Sửa</button>` : ""}
          ${perms.canDeleteRoutes ? `<button class="btn-sm btn-danger" onclick="deleteRoute(${r.id})">Xóa</button>` : ""}
        </td>
      </tr>
    `;
    })
    .join("");
}

function changeRouteStatus(id, newStatus) {
  const r = state.routes.find((item) => item.id === id);
  if (r) {
    r.status = newStatus;
    addAuditLog(`Đổi trạng thái tuyến ${r.code} sang "${newStatus}"`);
    renderAll();
    showToast(`Đã cập nhật trạng thái tuyến ${r.code}: ${newStatus}`);
  }
}

function deleteRoute(id) {
  if (!getPermissions().canDeleteRoutes) {
    showToast("Vai trò hiện tại không có quyền xóa tuyến cáp");
    return;
  }
  const r = state.routes.find((item) => item.id === id);
  state.routes = state.routes.filter((item) => item.id !== id);
  state.nodes = state.nodes.filter((n) => n.routeId !== id);
  state.incidents = state.incidents.filter((i) => i.routeId !== id);
  if (selectedRouteId === id) {
    selectedRouteId = getScopedRoutes()[0] ? getScopedRoutes()[0].id : null;
  }
  if (r) addAuditLog(`Xóa tuyến cáp ${r.code} - ${r.name}`);
  renderAll();
  showToast("Đã xóa tuyến cáp");
}

function resetNodeForm() {
  document.getElementById("editNodeId").value = "";
  document.getElementById("nodeFormTitle").textContent = "Thêm điểm nút";
  document.getElementById("submitNodeBtn").textContent = "+ Thêm nút";
  document.getElementById("cancelEditNodeBtn").style.display = "none";
  document.getElementById("addNodeForm").reset();
  document.getElementById("nOrder").value = 1;
  document.getElementById("nStatus").value = "Bình thường";
}

function startEditNode(id) {
  if (!getPermissions().canManageNodes) {
    showToast("Vai trò hiện tại không có quyền sửa điểm nút");
    return;
  }
  const n = state.nodes.find((item) => item.id === id);
  if (!n) return;
  switchTab("nodesTab");
  document.getElementById("editNodeId").value = String(n.id);
  document.getElementById("nRouteId").value = String(n.routeId);
  document.getElementById("nName").value = n.name;
  document.getElementById("nType").value = n.type;
  document.getElementById("nLat").value = n.lat;
  document.getElementById("nLng").value = n.lng;
  document.getElementById("nOrder").value = n.order;
  document.getElementById("nStatus").value = n.status || "Bình thường";
  document.getElementById("nodeFormTitle").textContent = `Sửa điểm nút: ${n.name}`;
  document.getElementById("submitNodeBtn").textContent = "Lưu điểm nút";
  document.getElementById("cancelEditNodeBtn").style.display = "inline-block";
}

function renderNodesTable() {
  const perms = getPermissions();
  const filterRoute = document.getElementById("filterNodeByRoute").value;
  const filterType = document.getElementById("filterNodeByType").value;
  const list = getScopedNodes().filter((n) => {
    const matchR = filterRoute === "ALL" || String(n.routeId) === filterRoute;
    const matchT = filterType === "ALL" || n.type.toLowerCase().includes(filterType.toLowerCase());
    return matchR && matchT;
  });

  document.getElementById("nodesTableBody").innerHTML = list
    .map((n) => {
      const r = state.routes.find((item) => item.id === n.routeId);
      return `
        <tr>
          <td><b>${n.name}</b></td>
          <td>${r ? `${r.code} - ${r.name}` : "N/A"}</td>
          <td>${n.type}</td>
          <td>${n.lat}, ${n.lng}</td>
          <td>#${n.order}</td>
          <td><span class="badge ${["Có lỗi", "Mất kết nối"].includes(n.status) ? "badge-danger" : (n.status === "Bảo trì" ? "badge-warn" : "badge-ok")}">${n.status || "Bình thường"}</span></td>
          <td>
            ${perms.canManageNodes ? `<button class="btn-sm" onclick="startEditNode(${n.id})">Sửa</button>` : ""}
            ${perms.canDeleteNodes ? `<button class="btn-sm btn-danger" onclick="deleteNode(${n.id})">Xóa</button>` : ""}
          </td>
        </tr>
      `;
    })
    .join("");
}

function deleteNode(id) {
  if (!getPermissions().canDeleteNodes) {
    showToast("Vai trò hiện tại không có quyền xóa điểm nút");
    return;
  }
  const n = state.nodes.find((item) => item.id === id);
  state.nodes = state.nodes.filter((item) => item.id !== id);
  if (n) addAuditLog(`Xóa điểm nút "${n.name}"`);
  renderAll();
  showToast("Đã xóa điểm nút");
}

function renderIncidentsTable() {
  const statusFilter = document.getElementById("filterIncidentStatus").value;
  const keyword = (document.getElementById("searchIncident")?.value || "").trim().toLowerCase();
  const list = getScopedIncidents().filter((i) => {
    const r = state.routes.find((item) => item.id === i.routeId);
    const matchesStatus = statusFilter === "ALL" || i.status === statusFilter;
    const haystack = [i.id, i.desc, i.handler, r?.code, r?.name, r?.area].join(" ").toLowerCase();
    return matchesStatus && (!keyword || haystack.includes(keyword));
  });
  document.getElementById("incidentsTableBody").innerHTML = list
    .map((i) => {
      const r = state.routes.find((item) => item.id === i.routeId);
      const history = (i.history || []).map((h) => `${h.time} - ${h.status} (${h.by})`).join("\n");
      return `
        <tr>
          <td title="${history}">#SC-${i.id}</td>
          <td>${r ? `${r.code} - ${r.name}` : "N/A"}</td>
          <td>${i.desc}</td>
          <td>${i.time}</td>
          <td>${i.handler || "Admin"}</td>
          <td>${i.status}</td>
          <td>
            <select onchange="updateIncidentStatus(${i.id}, this.value)" ${getPermissions().canManageIncidents ? "" : "disabled title=\"Bạn không có quyền cập nhật trạng thái sự cố\""}>
              <option value="Mới tiếp nhận" ${i.status === "Mới tiếp nhận" ? "selected" : ""}>Mới tiếp nhận</option>
              <option value="Đang xử lý" ${i.status === "Đang xử lý" ? "selected" : ""}>Đang xử lý</option>
              <option value="Đã khắc phục" ${i.status === "Đã khắc phục" ? "selected" : ""}>Đã khắc phục</option>
            </select>
          </td>
        </tr>
      `;
    })
    .join("");
}

function updateIncidentStatus(id, status) {
  if (!getPermissions().canManageIncidents) {
    showToast("Vai trò hiện tại không có quyền cập nhật trạng thái sự cố");
    renderIncidentsTable();
    return;
  }
  const inc = state.incidents.find((item) => item.id === id);
  if (inc) {
    const admin = getCurrentAdmin();
    inc.status = status;
    if (admin) inc.handler = admin.name;
    inc.history = Array.isArray(inc.history) ? inc.history : [];
    inc.history.unshift({ status, by: admin?.name || "Admin", time: new Date().toLocaleString("vi-VN") });
    syncRouteStatusFromIncidents(inc.routeId);
    addAuditLog(`Cập nhật sự cố #SC-${inc.id} sang "${status}"`);
    renderAll();
    showToast(`Đã cập nhật sự cố #SC-${inc.id}: ${status}`);
  }
}

function renderOtdrHistory() {
  const body = document.getElementById("otdrHistoryBody");
  if (!body) return;
  body.innerHTML = (state.otdrRecords || []).map((rec) => `
    <tr>
      <td>${rec.measuredAt || ""}</td><td><b>${rec.routeCode || ""}</b></td>
      <td>${Number(rec.distKm).toFixed(2)}</td><td>${Number(rec.lossDb).toFixed(2)}</td>
      <td>${rec.lat}, ${rec.lng}</td><td>${rec.operator || ""}</td>
      <td><button class="btn-sm" onclick="focusOtdrRecord(${rec.id})">Xem bản đồ</button></td>
    </tr>`).join("");
}

function focusOtdrRecord(id) {
  const rec = (state.otdrRecords || []).find((x) => x.id === id);
  if (!rec) return;
  state.otdrFaultPoint = { routeCode: rec.routeCode, distKm: rec.distKm, lossDb: rec.lossDb, lat: rec.lat, lng: rec.lng };
  saveState();
  switchTab("mapTab");
  renderMapFeatures();
  if (map) map.flyTo({ center: [rec.lng, rec.lat], zoom: 12 });
}

function renderInventory() {
  const body = document.getElementById("inventoryTableBody");
  if (!body) return;
  const q = (document.getElementById("searchInventory")?.value || "").trim().toLowerCase();
  const items = (state.inventory || []).filter((x) => [x.code, x.name, x.category, x.location].join(" ").toLowerCase().includes(q));
  const low = (state.inventory || []).filter((x) => Number(x.quantity) <= Number(x.minQuantity)).length;
  const total = (state.inventory || []).length;
  document.getElementById("inventorySummary").innerHTML = `<span><b>${total}</b> mặt hàng</span><span class="${low ? "inventory-low" : ""}"><b>${low}</b> mặt hàng dưới ngưỡng tồn</span>`;
  body.innerHTML = items.map((x) => {
    const isLow = Number(x.quantity) <= Number(x.minQuantity);
    return `<tr>
      <td><b>${x.code}</b></td><td>${x.name}</td><td>${x.category}</td>
      <td>${x.quantity} ${x.unit}</td><td>${x.minQuantity} ${x.unit}</td><td>${x.location || "—"}</td>
      <td><span class="badge ${isLow ? "badge-danger" : "badge-ok"}">${isLow ? "Cần bổ sung" : "Đủ tồn"}</span></td>
      <td><button class="btn-sm" onclick="editInventoryItem(${x.id})">Sửa</button> <button class="btn-sm btn-danger" onclick="deleteInventoryItem(${x.id})">Xóa</button></td>
    </tr>`;
  }).join("");
}

function resetInventoryForm() {
  document.getElementById("inventoryForm").reset();
  document.getElementById("inventoryEditId").value = "";
  document.getElementById("invUnit").value = "cái";
  document.getElementById("invMin").value = 2;
  document.getElementById("inventorySubmitBtn").textContent = "+ Thêm vật tư";
}

function editInventoryItem(id) {
  if (!getPermissions().canManageInventory) { showToast("Vai trò hiện tại chỉ được xem kho vật tư"); return; }
  const x = (state.inventory || []).find((item) => item.id === id);
  if (!x) return;
  document.getElementById("inventoryEditId").value = x.id;
  document.getElementById("invName").value = x.name;
  document.getElementById("invCode").value = x.code;
  document.getElementById("invCategory").value = x.category;
  document.getElementById("invUnit").value = x.unit;
  document.getElementById("invQuantity").value = x.quantity;
  document.getElementById("invMin").value = x.minQuantity;
  document.getElementById("invLocation").value = x.location || "";
  document.getElementById("inventorySubmitBtn").textContent = "Lưu cập nhật";
  document.getElementById("inventoryForm").scrollIntoView({ behavior: "smooth", block: "center" });
}

function deleteInventoryItem(id) {
  if (!getPermissions().canManageInventory) { showToast("Vai trò hiện tại chỉ được xem kho vật tư"); return; }
  if (!confirm("Bạn chắc chắn muốn xóa mặt hàng này?")) return;
  state.inventory = (state.inventory || []).filter((x) => x.id !== id);
  addAuditLog(`Xóa mặt hàng vật tư ID ${id}`);
  renderAll();
  showToast("Đã xóa mặt hàng vật tư");
}

function renderMaintenanceTable() {
  const allowedIds = new Set(getScopedRoutes().map((r) => r.id));
  const list = state.maintenances.filter((m) => allowedIds.has(m.routeId));
  document.getElementById("maintenanceTableBody").innerHTML = list
    .map((m) => {
      const r = state.routes.find((item) => item.id === m.routeId);
      return `
        <tr>
          <td><b>${r ? r.code : "N/A"}</b></td>
          <td>${m.date}</td>
          <td>${m.note}</td>
          <td><span class="badge badge-warn">${m.status}</span></td>
        </tr>
      `;
    })
    .join("");
}

// EXPORT CSV
function downloadCsv(filename, headers, rows) {
  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
  ].join("\n");
  const blob = new Blob(["﻿" + csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

const tabTitles = {
  mapTab: "Bản đồ giám sát",
  routesTab: "Quản lý tuyến cáp quang",
  nodesTab: "Quản lý điểm nút",
  incidentsTab: "Quản lý sự cố tuyến cáp",
  otdrTab: "Đo OTDR & Lịch bảo trì",
  inventoryTab: "Quản lý vật tư & thiết bị",
  adminsTab: "Admin & Nhật ký thao tác"
};

function switchTab(targetId) {
  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === targetId);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === targetId);
  });
  document.getElementById("pageTitle").textContent = tabTitles[targetId] || "Quản lý tuyến cáp quang";

  if (targetId === "mapTab" && map) {
    setTimeout(() => map.resize(), 100);
  }
}

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.getElementById("topbarAlertBtn").addEventListener("click", () => switchTab("incidentsTab"));

document.getElementById("areaScopeToggle").addEventListener("change", (e) => {
  state.filterByAdminArea = e.target.checked;
  const scoped = getScopedRoutes();
  if (scoped.length && !scoped.some((r) => r.id === selectedRouteId)) {
    selectedRouteId = scoped[0].id;
  }
  renderAll();
  showRouteDetail(selectedRouteId);
});

document.getElementById("basemapSelect").addEventListener("change", (e) => {
  if (!map) return;
  const isSat = e.target.value === "satellite";
  map.setLayoutProperty("carto-layer", "visibility", isSat ? "none" : "visible");
  map.setLayoutProperty("esri-layer", "visibility", isSat ? "visible" : "none");

  // Nền đường phố dùng nhãn Carto; nền vệ tinh dùng nhãn địa danh Esri.
  map.setLayoutProperty("labels-layer", "visibility", isSat ? "none" : "visible");
  if (map.getLayer("esri-places-layer")) {
    map.setLayoutProperty("esri-places-layer", "visibility", isSat ? "visible" : "none");
  }

  if (map.getLayer("nodes-label-layer")) {
    map.setPaintProperty("nodes-label-layer", "text-color", isSat ? "#ffffff" : "#0f172a");
    map.setPaintProperty("nodes-label-layer", "text-halo-color", isSat ? "#111827" : "#ffffff");
    map.setPaintProperty("nodes-label-layer", "text-halo-width", isSat ? 2.5 : 2);
  }
});

document.getElementById("mapFilterRoute").addEventListener("change", (e) => {
  if (e.target.value !== "ALL") {
    const rid = Number(e.target.value);
    selectedRouteId = rid;
    showRouteDetail(rid);
    focusSingleRoute(rid);
  }
  renderMapFeatures();
});

document.getElementById("mapFilterStatus").addEventListener("change", renderMapFeatures);

document.getElementById("togglePinModeBtn").addEventListener("click", (e) => {
  if (!getPermissions().canManageNodes) return;
  pinModeEnabled = !pinModeEnabled;
  if (pinModeEnabled && measureModeEnabled) {
    measureModeEnabled = false;
    measurePoints = [];
    document.getElementById("toggleMeasureBtn").classList.remove("active-mode");
    document.getElementById("mapWrap").classList.remove("measure-active");
  }
  e.target.classList.toggle("active-mode", pinModeEnabled);
  document.getElementById("mapWrap").classList.toggle("pin-active", pinModeEnabled);
  renderMapFeatures();
});

document.getElementById("toggleMeasureBtn").addEventListener("click", (e) => {
  measureModeEnabled = !measureModeEnabled;
  measurePoints = [];
  if (measureModeEnabled && pinModeEnabled) {
    pinModeEnabled = false;
    document.getElementById("togglePinModeBtn").classList.remove("active-mode");
    document.getElementById("mapWrap").classList.remove("pin-active");
  }
  e.target.classList.toggle("active-mode", measureModeEnabled);
  document.getElementById("mapWrap").classList.toggle("measure-active", measureModeEnabled);
  renderMapFeatures();
});

document.getElementById("fitAllRoutesBtn").addEventListener("click", () => {
  if (map) map.flyTo({ center: [107.05, 21.0], zoom: 9.2 });
});

document.getElementById("addRouteForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!getPermissions().canManageRoutes) return;
  const editId = document.getElementById("editRouteId").value;
  const payload = {
    code: document.getElementById("rCode").value.trim(),
    name: document.getElementById("rName").value.trim(),
    area: document.getElementById("rArea").value.trim(),
    length: parseFloat(document.getElementById("rLength").value),
    type: document.getElementById("rType").value.trim(),
    standard: document.getElementById("rStandard").value,
    totalFibers: parseInt(document.getElementById("rTotalFibers").value, 10),
    usedFibers: parseInt(document.getElementById("rUsedFibers").value, 10),
    status: document.getElementById("rStatus").value
  };

  if (editId) {
    const idx = state.routes.findIndex((r) => String(r.id) === editId);
    if (idx !== -1) {
      state.routes[idx] = { ...state.routes[idx], ...payload };
      addAuditLog(`Cập nhật tuyến cáp ${payload.code} - ${payload.name}`);
      showToast("Đã cập nhật tuyến cáp");
    }
  } else {
    const newId = Date.now();
    state.routes.push({ id: newId, ...payload });
    selectedRouteId = newId;
    addAuditLog(`Thêm tuyến cáp mới ${payload.code} - ${payload.name} (${payload.area})`);
    showToast("Đã thêm tuyến cáp mới");
  }

  resetRouteForm();
  renderAll();
  showRouteDetail(selectedRouteId);
});

document.getElementById("cancelEditRouteBtn").addEventListener("click", resetRouteForm);

document.getElementById("addNodeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!getPermissions().canManageNodes) return;
  const editNodeId = document.getElementById("editNodeId").value;
  const payload = {
    routeId: parseInt(document.getElementById("nRouteId").value, 10),
    name: document.getElementById("nName").value.trim(),
    type: document.getElementById("nType").value.trim(),
    lat: parseFloat(document.getElementById("nLat").value),
    lng: parseFloat(document.getElementById("nLng").value),
    order: parseInt(document.getElementById("nOrder").value, 10),
    status: document.getElementById("nStatus").value
  };

  if (editNodeId) {
    const idx = state.nodes.findIndex((n) => String(n.id) === editNodeId);
    if (idx !== -1) {
      state.nodes[idx] = { ...state.nodes[idx], ...payload };
      addAuditLog(`Cập nhật điểm nút "${payload.name}"`);
      showToast("Đã cập nhật điểm nút");
    }
  } else {
    state.nodes.push({ id: Date.now(), ...payload });
    addAuditLog(`Thêm điểm nút "${payload.name}" (${payload.lat}, ${payload.lng})`);
    showToast("Đã thêm điểm nút mới");
  }

  selectedRouteId = payload.routeId;
  resetNodeForm();
  renderAll();
  showRouteDetail(selectedRouteId);
});

document.getElementById("cancelEditNodeBtn").addEventListener("click", resetNodeForm);

document.getElementById("addIncidentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const routeId = parseInt(document.getElementById("iRouteId").value, 10);
  const status = document.getElementById("iStatus").value;
  const desc = document.getElementById("iDesc").value.trim();
  const admin = getCurrentAdmin();

  const newInc = {
    id: Math.floor(100 + Math.random() * 900),
    routeId,
    desc,
    time: new Date().toLocaleString("vi-VN"),
    status,
    handler: admin ? admin.name : "Admin",
    history: [{ status, by: admin ? admin.name : "Admin", time: new Date().toLocaleString("vi-VN") }]
  };

  state.incidents.unshift(newInc);
  syncRouteStatusFromIncidents(routeId);
  addAuditLog(`Ghi nhận sự cố #SC-${newInc.id}: ${desc} (${status})`);

  e.target.reset();
  renderAll();
  showRouteDetail(routeId);
  showToast("Đã ghi nhận sự cố mới");
});

document.getElementById("otdrForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const routeId = parseInt(document.getElementById("otdrRouteId").value, 10);
  const distKm = parseFloat(document.getElementById("otdrDistKm").value);
  const lossDb = parseFloat(document.getElementById("otdrLossDb").value);
  const route = state.routes.find((r) => r.id === routeId);
  const rNodes = state.nodes.filter((n) => n.routeId === routeId).sort((a, b) => a.order - b.order);

  if (!route || rNodes.length < 2) {
    showToast("Tuyến chưa đủ điểm nút để nội suy OTDR");
    return;
  }

  const ratio = Math.min(1, Math.max(0, distKm / (route.length || 1)));
  const start = rNodes[0];
  const end = rNodes[rNodes.length - 1];
  const faultLat = Number((start.lat + (end.lat - start.lat) * ratio).toFixed(4));
  const faultLng = Number((start.lng + (end.lng - start.lng) * ratio).toFixed(4));

  let nearestNode = rNodes[0];
  let minD = Infinity;
  rNodes.forEach((n) => {
    const d = haversineKm(faultLat, faultLng, n.lat, n.lng);
    if (d < minD) { minD = d; nearestNode = n; }
  });

  state.otdrFaultPoint = { routeCode: route.code, distKm, lossDb, lat: faultLat, lng: faultLng };
  const admin = getCurrentAdmin();
  state.otdrRecords = state.otdrRecords || [];
  state.otdrRecords.unshift({
    id: Date.now(), routeId, routeCode: route.code, distKm, lossDb,
    lat: faultLat, lng: faultLng, nearestNode: nearestNode.name,
    measuredAt: new Date().toLocaleString("vi-VN"), operator: admin?.name || "Admin"
  });
  addAuditLog(`Lưu kết quả OTDR tuyến ${route.code}: ${distKm} km, ${lossDb} dB`);
  document.getElementById("otdrResultBox").innerHTML = `
    <div style="padding:10px; background:#fef2f2; border:1px solid #fecaca; border-radius:8px;">
      <b>Kết quả OTDR tuyến ${route.code}:</b><br/>
      • Tọa độ nghi ngờ: <b>${faultLat}, ${faultLng}</b> (Suy hao: ${lossDb} dB)<br/>
      • Điểm nút gần nhất: <b>${nearestNode.name}</b> (cách ~${minD.toFixed(2)} km)
    </div>
  `;
  addAuditLog(`Đo OTDR tuyến ${route.code} tại ${distKm} km (${lossDb} dB)`);
  renderAll();
  if (map) map.flyTo({ center: [faultLng, faultLat], zoom: 11.5 });
  showToast("Đã đánh dấu điểm nghi ngờ đứt cáp trên bản đồ");
});

document.getElementById("maintenanceForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const routeId = parseInt(document.getElementById("mRouteId").value, 10);
  const date = document.getElementById("mDate").value;
  const note = document.getElementById("mNote").value.trim();
  state.maintenances.unshift({ id: Date.now(), routeId, date, note, status: "Đã lên lịch" });
  addAuditLog(`Lên lịch bảo trì ngày ${date}: ${note}`);
  e.target.reset();
  renderAll();
  showToast("Đã thêm lịch bảo trì định kỳ");
});

document.getElementById("addAdminForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!getPermissions().canManageAdmins) return;
  const name = document.getElementById("admName").value.trim();
  const area = document.getElementById("admArea").value.trim();
  const role = document.getElementById("admRole").value;
  const password = document.getElementById("admPassword").value;

  state.admins.push({ id: Date.now(), name, area, role, password, locked: false });
  addAuditLog(`Thêm tài khoản Admin "${name}" (${role} — ${area})`);
  e.target.reset();
  renderAll();
  showToast(`Đã thêm Admin ${name}`);
});

document.getElementById("changePasswordForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const admin = getCurrentAdmin();
  const oldP = document.getElementById("oldPwdInput").value;
  const newP = document.getElementById("newPwdInput").value;
  if (oldP !== admin.password) {
    showToast("Mật khẩu hiện tại không đúng!");
    return;
  }
  admin.password = newP;
  addAuditLog("Đổi mật khẩu tài khoản cá nhân");
  e.target.reset();
  saveState();
  showToast("Đã cập nhật mật khẩu mới");
});

document.getElementById("exportRoutesCsvBtn").addEventListener("click", () => {
  const rows = getScopedRoutes().map((r) => [r.code, r.name, r.area, r.length, r.type, r.standard || "G.652D", r.status]);
  downloadCsv("tuyen_cap_quang.csv", ["MaTuyen", "TenTuyen", "KhuVuc", "ChieuDai_km", "LoaiCap", "ChuanSoi", "TrangThai"], rows);
});

document.getElementById("exportIncidentsCsvBtn").addEventListener("click", () => {
  const rows = getScopedIncidents().map((i) => [`SC-${i.id}`, i.routeId, i.desc, i.time, i.handler, i.status]);
  downloadCsv("su_co_cap_quang.csv", ["MaSC", "RouteId", "MoTa", "ThoiGian", "NguoiXuLy", "TrangThai"], rows);
});

document.getElementById("exportAuditCsvBtn").addEventListener("click", () => {
  const rows = state.auditLogs.map((l) => [l.time, l.actor, l.action]);
  downloadCsv("nhat_ky_admin.csv", ["ThoiGian", "Admin", "HanhDong"], rows);
});

document.getElementById("searchRoute").addEventListener("input", renderRoutesTable);
document.getElementById("filterRouteStatus").addEventListener("change", renderRoutesTable);
document.getElementById("filterNodeByRoute").addEventListener("change", renderNodesTable);
document.getElementById("filterNodeByType").addEventListener("change", renderNodesTable);
document.getElementById("filterIncidentStatus").addEventListener("change", renderIncidentsTable);
document.getElementById("searchIncident").addEventListener("input", renderIncidentsTable);
document.getElementById("searchInventory").addEventListener("input", renderInventory);

document.getElementById("inventoryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!getPermissions().canManageInventory) { showToast("Vai trò hiện tại chỉ được xem kho vật tư"); return; }
  const id = document.getElementById("inventoryEditId").value;
  const item = {
    code: document.getElementById("invCode").value.trim(),
    name: document.getElementById("invName").value.trim(),
    category: document.getElementById("invCategory").value,
    unit: document.getElementById("invUnit").value.trim(),
    quantity: Number(document.getElementById("invQuantity").value),
    minQuantity: Number(document.getElementById("invMin").value),
    location: document.getElementById("invLocation").value.trim()
  };
  state.inventory = state.inventory || [];
  if (id) {
    const index = state.inventory.findIndex((x) => String(x.id) === id);
    if (index >= 0) state.inventory[index] = { ...state.inventory[index], ...item };
    addAuditLog(`Cập nhật tồn kho ${item.code} - ${item.name}`);
    showToast("Đã cập nhật vật tư");
  } else {
    state.inventory.unshift({ id: Date.now(), ...item });
    addAuditLog(`Thêm vật tư ${item.code} - ${item.name}`);
    showToast("Đã thêm vật tư");
  }
  resetInventoryForm();
  renderAll();
});

document.getElementById("exportInventoryCsvBtn").addEventListener("click", () => {
  const rows = (state.inventory || []).map((x) => [x.code, x.name, x.category, x.quantity, x.unit, x.minQuantity, x.location]);
  downloadCsv("ton_kho_vat_tu.csv", ["MaVatTu", "TenVatTu", "Nhom", "SoLuong", "DonVi", "NguongCanhBao", "ViTri"], rows);
});

document.getElementById("exportOtdrCsvBtn").addEventListener("click", () => {
  const rows = (state.otdrRecords || []).map((x) => [x.measuredAt, x.routeCode, x.distKm, x.lossDb, x.lat, x.lng, x.nearestNode, x.operator]);
  downloadCsv("lich_su_otdr.csv", ["ThoiGian", "MaTuyen", "KhoangCach_km", "SuyHao_dB", "Lat", "Lng", "NutGanNhat", "NguoiDo"], rows);
});

function renderAll() {
  applyRoleAndAreaUI();
  renderStats();
  renderRouteSelects();
  renderRoutesTable();
  renderNodesTable();
  renderIncidentsTable();
  renderMaintenanceTable();
  renderOtdrHistory();
  renderInventory();
  renderAdminsSection();
  renderMapFeatures();
  saveState();
}

applyAuthView();
