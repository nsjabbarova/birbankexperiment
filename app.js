const defaults = {
  pushEnabled: true,
  transactions: true,
  insights: true,
  offers: false,
  quietHours: false,
  quietStart: "22:00",
  quietEnd: "08:00"
};
const storageKey = "birbank-notification-preferences";
const controls = Object.fromEntries(Object.keys(defaults).map(key => [key, document.getElementById(key)]));
let preferences = { ...defaults };

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved && typeof saved === "object") {
    for (const key of Object.keys(defaults)) {
      if (typeof saved[key] === typeof defaults[key] &&
          (typeof saved[key] !== "string" || /^([01]\d|2[0-3]):[0-5]\d$/.test(saved[key]))) {
        preferences[key] = saved[key];
      }
    }
  }
} catch {
  // The prototype remains usable if storage is unavailable or contains invalid data.
}

function render() {
  for (const [key, control] of Object.entries(controls)) {
    if (control.type === "checkbox") control.checked = preferences[key];
    else control.value = preferences[key];
  }

  const enabled = preferences.pushEnabled;
  for (const key of ["transactions", "insights", "offers", "quietHours", "quietStart", "quietEnd"]) {
    controls[key].disabled = !enabled;
  }
  document.getElementById("quiet-time").hidden = !preferences.quietHours;
  const status = document.getElementById("push-status");
  status.textContent = enabled ? "ON" : "OFF";
  status.classList.toggle("off", !enabled);
  const count = ["transactions", "insights", "offers"].filter(key => preferences[key]).length;
  document.getElementById("category-count").textContent = `${count} of 3 selected`;
  document.getElementById("preview-title").textContent = !enabled
    ? "Push notifications are off"
    : preferences.transactions ? "Just paid with your card" : "You're in control";
  document.getElementById("preview-text").textContent = !enabled
    ? "Turn them on to receive updates on your phone."
    : preferences.transactions ? "₼ 24.50 at your favorite coffee spot ☕" : "Your notification preferences are up to date.";
}

for (const [key, control] of Object.entries(controls)) {
  control.addEventListener("change", () => {
    if (control.type === "time" && !control.value) {
      control.value = preferences[key];
      return;
    }
    preferences[key] = control.type === "checkbox" ? control.checked : control.value;
    let message = "Your preferences are saved automatically";
    try {
      localStorage.setItem(storageKey, JSON.stringify(preferences));
    } catch {
      message = "Changes are only saved for this session";
    }
    document.getElementById("save-message").textContent = message;
    render();
  });
}

render();
