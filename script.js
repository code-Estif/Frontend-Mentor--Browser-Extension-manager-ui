// Extension data
const data = [
  {
    logo: "./assets/images/logo-devlens.svg",
    name: "DevLens",
    description: "Quickly inspect page layouts and visualize element boundaries.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-style-spy.svg",
    name: "StyleSpy",
    description: "Instantly analyze and copy CSS from any webpage element.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-speed-boost.svg",
    name: "SpeedBoost",
    description: "Optimizes browser resource usage to accelerate page loading.",
    isActive: false,
  },
  {
    logo: "./assets/images/logo-json-wizard.svg",
    name: "JSONWizard",
    description: "Formats, validates, and prettifies JSON responses in-browser.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-tab-master-pro.svg",
    name: "TabMaster Pro",
    description: "Organizes browser tabs into groups and sessions.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-viewport-buddy.svg",
    name: "ViewportBuddy",
    description: "Simulates various screen resolutions directly within browser.",
    isActive: false,
  },
  {
    logo: "./assets/images/logo-markup-notes.svg",
    name: "Markup Notes",
    description: "Enables annotation and notes directly onto webpages for collaborative debugging.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-grid-guides.svg",
    name: "GridGuides",
    description: "Overlay customizable grids and alignment guides on any webpage.",
    isActive: false,
  },
  {
    logo: "./assets/images/logo-palette-picker.svg",
    name: "Palette Picker",
    description: "Instantly extracts color palettes from any webpage.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-link-checker.svg",
    name: "LinkChecker",
    description: "Scans and highlights broken links on any page.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-dom-snapshot.svg",
    name: "DOM Snapshot",
    description: "Capture and export DOM structures quickly.",
    isActive: false,
  },
  {
    logo: "./assets/images/logo-console-plus.svg",
    name: "ConsolePlus",
    description: "Enhanced developer console with advanced filtering and logging.",
    isActive: true,
  },
];

// State management
let currentState = "all";
let searchTerm = "";
let darkMode = localStorage.getItem("darkmode") || "light";

// DOM elements
const extensionsArea = document.querySelector(".extension-panel");
const filters = document.querySelector(".filters");
const searchInput = document.querySelector(".search-input");
const themeIcon = document.querySelector(".theme-icon");
const themeIconImg = themeIcon?.querySelector("img");

// Initialize theme
function initializeTheme() {
  if (darkMode === "dark") {
    document.body.classList.add("dark");
    if (themeIconImg) {
      themeIconImg.setAttribute("src", "./assets/images/icon-sun.svg");
      themeIconImg.setAttribute("alt", "switch to light mode");
    }
  }
}

// Theme switching
function switchTheme() {
  darkMode = darkMode === "dark" ? "light" : "dark";
  
  if (darkMode === "dark") {
    document.body.classList.add("dark");
    if (themeIconImg) {
      themeIconImg.setAttribute("src", "./assets/images/icon-sun.svg");
      themeIconImg.setAttribute("alt", "switch to light mode");
    }
  } else {
    document.body.classList.remove("dark");
    if (themeIconImg) {
      themeIconImg.setAttribute("src", "./assets/images/icon-moon.svg");
      themeIconImg.setAttribute("alt", "switch to dark mode");
    }
  }
  
  localStorage.setItem("darkmode", darkMode);
}

// Display extensions
function displayData(arr) {
  extensionsArea.innerHTML = "";
  
  if (arr.length === 0) {
    extensionsArea.innerHTML = `<p class="no-result">No extension found</p>`;
    return;
  }
  
  arr.forEach((element) => {
    const { logo, name, description, isActive } = element;
    extensionsArea.innerHTML += `
      <div class="card" data-name="${name}">
        <div class="images-text">
          <img src="${logo}" alt="${name}" />
          <div class="text-section">
            <strong>${name}</strong>
            <p>${description}</p>
          </div>
        </div>
        <div class="btns">
          <button class="remove" data-name="${name}">remove</button>
          <div 
            tabindex="0" 
            role="switch" 
            aria-checked="${isActive}" 
            class="toggle-switch ${isActive ? 'active' : ''}" 
            data-name="${name}"
          >
            <div class="toggle-slider"></div>
          </div>
        </div>
      </div>`;
  });
}

// Filter data
function getFilteredData() {
  let filtered = [...data];
  
  // Apply search filter
  if (searchTerm) {
    filtered = filtered.filter(extension => 
      extension.name.toLowerCase().includes(searchTerm) ||
      extension.description.toLowerCase().includes(searchTerm)
    );
  }
  
  // Apply status filter
  if (currentState === "active") {
    filtered = filtered.filter(extension => extension.isActive);
  } else if (currentState === "inactive") {
    filtered = filtered.filter(extension => !extension.isActive);
  }
  
  return filtered;
}

// Update filter buttons
function updateFilterButtons(activeFilterId) {
  const buttons = filters.querySelectorAll("button");
  buttons.forEach((btn) => {
    btn.classList.remove("toggle");
  });
  
  const activeButton = document.getElementById(activeFilterId);
  if (activeButton) {
    activeButton.classList.add("toggle");
  }
}

// Render current view
function renderCurrentView() {
  updateFilterButtons(currentState);
  const filteredData = getFilteredData();
  displayData(filteredData);
}

// Toggle extension active state
function toggleExtension(name) {
  const extension = data.find(ext => ext.name === name);
  if (extension) {
    extension.isActive = !extension.isActive;
    renderCurrentView();
  }
}

// Remove extension
function removeExtension(name) {
  const index = data.findIndex(ext => ext.name === name);
  if (index > -1) {
    data.splice(index, 1);
    renderCurrentView();
  }
}

// Event listeners
themeIcon?.addEventListener("click", switchTheme);

searchInput?.addEventListener("input", (e) => {
  searchTerm = e.target.value.toLowerCase().trim();
  renderCurrentView();
});

searchInput?.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchInput.value = "";
    searchTerm = "";
    renderCurrentView();
    searchInput.focus();
  }
});

filters?.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    const filterState = e.target.id;
    if (["all", "active", "inactive"].includes(filterState)) {
      currentState = filterState;
      renderCurrentView();
    }
  }
});

extensionsArea?.addEventListener("click", (e) => {
  const target = e.target;
  
  // Handle remove button
  if (target.classList.contains("remove")) {
    const name = target.dataset.name;
    removeExtension(name);
    return;
  }
  
  // Handle toggle switch
  const toggleSwitch = target.closest(".toggle-switch");
  if (toggleSwitch) {
    const name = toggleSwitch.dataset.name;
    toggleExtension(name);
  }
});

extensionsArea?.addEventListener("keydown", (e) => {
  if (e.target.classList.contains("toggle-switch") && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    const name = e.target.dataset.name;
    toggleExtension(name);
  }
});

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initializeTheme();
  renderCurrentView();
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // Ctrl/Cmd + K for search focus
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    searchInput?.focus();
  }
  
  // Ctrl/Cmd + D for theme toggle
  if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
    e.preventDefault();
    switchTheme();
  }
});