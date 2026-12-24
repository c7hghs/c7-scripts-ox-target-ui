import { fetchNui } from "./fetchNui.js";

const optionsWrapper = document.getElementById("options-wrapper");

let resizeRaf = null;

function unifyOptionWidths() {
  resizeRaf = null;

  const options = optionsWrapper.querySelectorAll('.option-container');
  if (!options.length) return;

  // Reset widths so we measure natural content size
  options.forEach((el) => (el.style.width = 'auto'));

  let max = 0;
  options.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.width > max) max = rect.width;
  });

  // Cap to keep the UI from becoming a cinema banner on long labels.
  const capped = Math.min(Math.ceil(max), 560);
  options.forEach((el) => (el.style.width = `${capped}px`));
}

function requestUnifyWidths() {
  if (resizeRaf) return;
  resizeRaf = requestAnimationFrame(unifyOptionWidths);
}

function onClick() {
  // when nuifocus is disabled after a click, the hover event is never released
  this.style.pointerEvents = "none";

  fetchNui("select", [this.targetType, this.targetId, this.zoneId]);
  // is there a better way to handle this? probably
  setTimeout(() => (this.style.pointerEvents = "auto"), 100);
}

export function createOptions(type, data, id, zoneId) {
  if (data.hide) return;

  const option = document.createElement("div");
  const iconElement = `<i class="fa-fw ${data.icon} option-icon" ${
    data.iconColor ? `style = color:${data.iconColor} !important` : null
  }"></i>`;

  option.innerHTML = `${iconElement}<p class="option-label">${data.label}</p>`;
  option.className = "option-container";
  option.targetType = type;
  option.targetId = id;
  option.zoneId = zoneId;
  option.dataset.group = zoneId ? `zone${zoneId}` : type;
  if (data.openMenu) option.dataset.sub = data.openMenu === 'home' ? 'back' : 'open';

  option.addEventListener("click", onClick);
  optionsWrapper.appendChild(option);

  // Ensure all options share the same width (largest label wins).
  requestUnifyWidths();
}
