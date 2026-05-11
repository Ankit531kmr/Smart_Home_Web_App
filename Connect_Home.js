const loginScreen = document.getElementById("loginScreen");
const appScreen = document.getElementById("appScreen");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const loginForm = document.getElementById("loginForm");
const profileName = document.getElementById("profileName");
const profileCardName = document.getElementById("profileCardName");
const profileEmail = document.getElementById("profileEmail");
const themeIcon = document.getElementById("themeIcon");
const roomsGrid = document.getElementById("roomsGrid");
const devicesList = document.getElementById("devicesList");
const activeDevicesCount = document.getElementById("activeDevicesCount");
const addDeviceForm = document.getElementById("addDeviceForm");
const roomSelect = document.getElementById("roomSelect");
const newRoomField = document.getElementById("newRoomField");
const newRoomInput = document.getElementById("newRoomInput");
const newDeviceInput = document.getElementById("newDeviceInput");
const addDeviceMessage = document.getElementById("addDeviceMessage");

let energyChart;
const roomDevices = {
  "Living Room": ["Fan", "AC", "Television", "3 Lights"],
  "Bedroom": ["AC", "Fan", "2 Lights"],
  "Kitchen": ["Oven", "Refrigerator", "Coffee Maker", "2 Lights"]
};

function toTitleCase(value) {
  return value
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

function resolveExistingRoomName(inputName) {
  const normalized = inputName.trim().toLowerCase();
  if (!normalized) return "";
  const existing = Object.keys(roomDevices).find((room) => room.toLowerCase() === normalized);
  return existing || toTitleCase(inputName);
}

function getRoomState(deviceCount) {
  if (deviceCount >= 4) return "Online";
  if (deviceCount >= 2) return "Active";
  return "Standby";
}

function getDeviceUnits(deviceName) {
  const match = deviceName.trim().match(/^(\d+)\s+/);
  return match ? Number(match[1]) : 1;
}

function getRoomDeviceCount(devices) {
  return devices.reduce((sum, device) => sum + getDeviceUnits(device), 0);
}

function getTotalDevices() {
  return Object.values(roomDevices).reduce((sum, list) => sum + getRoomDeviceCount(list), 0);
}

function updateRoomSelectOptions() {
  const roomOptions = Object.keys(roomDevices)
    .sort((a, b) => a.localeCompare(b))
    .map((room) => `<option value="${room}">${room}</option>`)
    .join("");

  roomSelect.innerHTML = `${roomOptions}<option value="__new__">+ Add New Room</option>`;
}

function renderRoomsSection() {
  roomsGrid.innerHTML = Object.entries(roomDevices)
    .map(([room, devices]) => `
      <div class="card">
        <strong>${room}</strong>
        <p style="color: var(--muted);">Devices: ${devices.join(", ")}</p>
      </div>
    `)
    .join("");
}

function renderDevicesSection() {
  devicesList.innerHTML = Object.entries(roomDevices)
    .map(([room, devices]) => `
      <div class="section-card list-card">
        <div>
          <strong>${room} Devices</strong>
          <p style="margin: 6px 0 0; color: var(--muted);">${devices.join(", ")} connected</p>
        </div>
        <span class="status-pill">${getRoomState(getRoomDeviceCount(devices))}</span>
      </div>
    `)
    .join("");
}

function renderDeviceData() {
  updateRoomSelectOptions();
  renderRoomsSection();
  renderDevicesSection();
  activeDevicesCount.textContent = String(getTotalDevices());
}

function showFormMessage(message, isSuccess) {
  addDeviceMessage.textContent = message;
  addDeviceMessage.style.color = isSuccess ? "var(--accent)" : "#ff9fa8";
}

function updateThemeIcon() {
  themeIcon.className = document.body.classList.contains("light") ? "fas fa-sun" : "fas fa-moon";
}

function toggleTheme() {
  document.body.classList.toggle("light");
  localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
  updateThemeIcon();
}

function toggleMenu() {
  sidebar.classList.toggle("active");
  sidebarOverlay.classList.toggle("active");
}

function closeMenu() {
  sidebar.classList.remove("active");
  sidebarOverlay.classList.remove("active");
}

function toggleDevice(btn) {
  btn.classList.toggle("active");
  btn.textContent = btn.classList.contains("active") ? "ON" : "OFF";
}

function showSection(id, link) {
  document.querySelectorAll(".section").forEach((section) => section.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  document.querySelectorAll(".sidebar nav a").forEach((item) => item.classList.remove("active"));
  if (link) {
    link.classList.add("active");
  } else {
    const currentLink = document.querySelector(`.sidebar nav a[data-section="${id}"]`);
    if (currentLink) currentLink.classList.add("active");
  }

  closeMenu();
}

function openDashboard(email) {
  const name = email.split("@")[0].replace(/[._-]/g, " ");
  const formattedName = name.replace(/\b\w/g, (char) => char.toUpperCase()) || "User";

  profileName.textContent = formattedName;
  profileCardName.textContent = formattedName;
  profileEmail.textContent = email;

  loginScreen.classList.add("hidden");
  appScreen.classList.remove("hidden");

  if (!energyChart) {
    const ctx = document.getElementById("energyChart");
    energyChart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [{
          label: "Energy (kWh)",
          data: [5, 7, 6, 8, 9, 7, 6],
          backgroundColor: [
            "rgba(89, 208, 255, 0.82)",
            "rgba(89, 208, 255, 0.76)",
            "rgba(89, 208, 255, 0.72)",
            "rgba(126, 240, 200, 0.76)",
            "rgba(126, 240, 200, 0.82)",
            "rgba(89, 208, 255, 0.74)",
            "rgba(89, 208, 255, 0.68)"
          ],
          borderRadius: 12
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: getComputedStyle(document.body).getPropertyValue("--text").trim()
            }
          }
        },
        scales: {
          x: {
            ticks: {
              color: getComputedStyle(document.body).getPropertyValue("--muted").trim()
            },
            grid: {
              display: false
            }
          },
          y: {
            ticks: {
              color: getComputedStyle(document.body).getPropertyValue("--muted").trim()
            },
            grid: {
              color: "rgba(255,255,255,0.08)"
            }
          }
        }
      }
    });
  }
}

function logout() {
  appScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  closeMenu();
}

loginForm.addEventListener("submit", function(event) {
  event.preventDefault();
  const email = document.getElementById("email").value.trim() || "user@email.com";
  openDashboard(email);
});

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
}

updateThemeIcon();
renderDeviceData();

roomSelect.addEventListener("change", function() {
  const addingNewRoom = roomSelect.value === "__new__";
  newRoomField.classList.toggle("hidden", !addingNewRoom);
  newRoomInput.required = addingNewRoom;
});

addDeviceForm.addEventListener("submit", function(event) {
  event.preventDefault();
  const selectedRoom = roomSelect.value;
  const inputRoomName = selectedRoom === "__new__" ? newRoomInput.value.trim() : selectedRoom;
  const roomName = resolveExistingRoomName(inputRoomName);
  const deviceName = toTitleCase(newDeviceInput.value.trim());

  if (!roomName || !deviceName) {
    showFormMessage("Please enter both room and device name.", false);
    return;
  }

  if (!roomDevices[roomName]) {
    roomDevices[roomName] = [];
  }

  const duplicate = roomDevices[roomName].some((device) => device.toLowerCase() === deviceName.toLowerCase());
  if (duplicate) {
    showFormMessage(`${deviceName} already exists in ${roomName}.`, false);
    return;
  }

  roomDevices[roomName].push(deviceName);
  renderDeviceData();
  showFormMessage(`${deviceName} added to ${roomName}. Rooms and Devices are updated.`, true);
  newDeviceInput.value = "";
  newRoomInput.value = "";
  roomSelect.value = roomName;
  roomSelect.dispatchEvent(new Event("change"));
});
