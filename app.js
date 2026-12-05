const countryMetadata = [
  { name: "Portugal", flag: "🇵🇹", continent: "Europe", city: "Lisbon" },
  { name: "Japan", flag: "🇯🇵", continent: "Asia", city: "Tokyo" },
  { name: "Thailand", flag: "🇹🇭", continent: "Asia", city: "Chiang Mai" },
  { name: "Italy", flag: "🇮🇹", continent: "Europe", city: "Rome" },
  { name: "Mexico", flag: "🇲🇽", continent: "North America", city: "Oaxaca" },
  { name: "Indonesia", flag: "🇮🇩", continent: "Asia", city: "Bali" },
  { name: "France", flag: "🇫🇷", continent: "Europe", city: "Paris" },
  { name: "South Africa", flag: "🇿🇦", continent: "Africa", city: "Cape Town" },
  { name: "United States", flag: "🇺🇸", continent: "North America", city: "San Francisco" },
  { name: "Spain", flag: "🇪🇸", continent: "Europe", city: "Barcelona" },
  { name: "Vietnam", flag: "🇻🇳", continent: "Asia", city: "Hanoi" },
  { name: "Australia", flag: "🇦🇺", continent: "Oceania", city: "Melbourne" },
  { name: "Greece", flag: "🇬🇷", continent: "Europe", city: "Athens" },
  { name: "Malaysia", flag: "🇲🇾", continent: "Asia", city: "Kuala Lumpur" },
  { name: "Singapore", flag: "🇸🇬", continent: "Asia", city: "Singapore" },
  { name: "Morocco", flag: "🇲🇦", continent: "Africa", city: "Marrakech" },
  { name: "Canada", flag: "🇨🇦", continent: "North America", city: "Vancouver" },
  { name: "United Kingdom", flag: "🇬🇧", continent: "Europe", city: "London" }
];

const localDemoProfile = {
  id: "local-demo-user",
  username: "mayachen",
  display_name: "Maya Chen",
  home_country: "United States",
  location: "San Francisco, CA",
  bio: "Collecting small moments and good food around the world.",
  avatar_url: null,
  is_public: true
};
const localDemoTravelers = [
  { id: "demo-alex", username: "alexrivera", display_name: "Alex Rivera", home_country: "United States", location: "Brooklyn, NY", bio: "Tokyo, Kyoto & Osaka · 2025", is_public: true, countries: ["Japan"] },
  { id: "demo-nina", username: "ninaokafor", display_name: "Nina Okafor", home_country: "United Kingdom", location: "London, UK", bio: "Solo in Japan for 3 weeks", is_public: true, countries: ["Japan"] },
  { id: "demo-leo", username: "leopark", display_name: "Leo Park", home_country: "United States", location: "Seattle, WA", bio: "12 days eating my way around", is_public: true, countries: ["Japan", "Thailand"] },
  { id: "demo-sofia", username: "sofiamendes", display_name: "Sofia Mendes", home_country: "Portugal", location: "Lisbon, Portugal", bio: "A local's guide to the good stuff", is_public: true, countries: ["Portugal", "Spain"] },
  { id: "demo-jamie", username: "jamiechen", display_name: "Jamie Chen", home_country: "Australia", location: "Melbourne, Australia", bio: "Road-tripped the whole coastline", is_public: true, countries: ["Australia"] },
  { id: "demo-priya", username: "priyashah", display_name: "Priya Shah", home_country: "Canada", location: "Toronto, Canada", bio: "Temples, trains & street food", is_public: true, countries: ["Thailand", "Vietnam"] },
  { id: "demo-mateo", username: "mateosilva", display_name: "Mateo Silva", home_country: "Mexico", location: "Mexico City, Mexico", bio: "Slow travel, all over Mexico", is_public: true, countries: ["Mexico"] }
];
const localDemoVisited = countryMetadata.map(({ name }, index) => ({
  name,
  visited: "SAMPLE TRIP",
  addedAt: Date.now() - index * 86400000
}));
const localDemoWishlist = [
  { name: "Iceland", note: "Northern lights & hot springs" },
  { name: "Peru", note: "The long way to Machu Picchu" },
  { name: "New Zealand", note: "A little bit of everything" },
  { name: "Turkey", note: "Between two continents" }
];

// Based on https://www.un.org/en/about-us/member-states, with three requested additions.
const countries = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia",
  "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium",
  "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria",
  "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad",
  "Chile", "China", "Colombia", "Comoros", "Republic of the Congo", "Costa Rica", "Côte d'Ivoire", "Croatia", "Cuba", "Cyprus",
  "Czechia", "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador",
  "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland",
  "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea",
  "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq",
  "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait",
  "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania",
  "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania",
  "Mauritius", "Mexico", "Federated States of Micronesia", "Monaco", "Mongolia", "Montenegro", "Morocco",
  "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger",
  "Nigeria", "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Panama", "Papua New Guinea",
  "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "South Korea", "Moldova", "Romania", "Russia",
  "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino",
  "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore",
  "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Sudan", "Spain", "Sri Lanka", "Sudan",
  "Suriname", "Sweden", "Switzerland", "Syria", "Tajikistan", "Thailand", "Timor-Leste", "Togo", "Tonga",
  "Trinidad and Tobago", "Tunisia", "Türkiye", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine",
  "United Arab Emirates", "United Kingdom", "United States", "Tanzania", "Uruguay", "Uzbekistan", "Vanuatu",
  "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

const mapNameAliases = {
  "United States of America": "United States",
  "The Bahamas": "Bahamas",
  "Bahamas (The)": "Bahamas",
  "Republic of Serbia": "Serbia",
  "United Republic of Tanzania": "Tanzania",
  "Venezuela, Bolivarian Republic of": "Venezuela",
  "Czech Republic": "Czechia",
  "Iran (Islamic Republic of)": "Iran",
  "Republic of Korea": "South Korea",
  "Democratic People's Republic of Korea": "North Korea",
  Congo: "Republic of the Congo",
  "Republic of Moldova": "Moldova",
  "Bolivia (Plurinational State of)": "Bolivia",
  "Brunei Darussalam": "Brunei",
  "Micronesia, Federated States of": "Federated States of Micronesia",
  "Lao People's Democratic Republic": "Laos",
  "Viet Nam": "Vietnam",
  "Ivory Coast": "Côte d'Ivoire",
  "São Tomé and Principe": "Sao Tome and Principe",
  "East Timor": "Timor-Leste",
  eSwatini: "Eswatini",
  Turkey: "Türkiye",
  "Hong Kong S.A.R.": "Hong Kong",
  "Macao S.A.R": "Macau",
  "Macao S.A.R.": "Macau"
};
const selectableCountries = [...new Set([...countries, "Taiwan", "Hong Kong", "Macau"])]
  .sort((a, b) => a.localeCompare(b));

const flagByCountry = Object.fromEntries([
  ...countryMetadata.map(({ name, flag, continent, city }) => [name, { flag, continent, city }]),
  ["Iceland", { flag: "🇮🇸", continent: "Europe", city: "Reykjavik" }],
  ["Peru", { flag: "🇵🇪", continent: "South America", city: "Lima" }],
  ["New Zealand", { flag: "🇳🇿", continent: "Oceania", city: "Auckland" }],
  ["Turkey", { flag: "🇹🇷", continent: "Asia", city: "Istanbul" }],
  ["Argentina", { flag: "🇦🇷", continent: "South America" }],
  ["Austria", { flag: "🇦🇹", continent: "Europe" }],
  ["Belgium", { flag: "🇧🇪", continent: "Europe" }],
  ["Cambodia", { flag: "🇰🇭", continent: "Asia" }],
  ["China", { flag: "🇨🇳", continent: "Asia" }],
  ["Colombia", { flag: "🇨🇴", continent: "South America" }],
  ["Croatia", { flag: "🇭🇷", continent: "Europe" }],
  ["Germany", { flag: "🇩🇪", continent: "Europe" }],
  ["India", { flag: "🇮🇳", continent: "Asia" }],
  ["Ireland", { flag: "🇮🇪", continent: "Europe" }],
  ["Netherlands", { flag: "🇳🇱", continent: "Europe" }],
  ["Philippines", { flag: "🇵🇭", continent: "Asia" }],
  ["South Korea", { flag: "🇰🇷", continent: "Asia" }],
  ["Sweden", { flag: "🇸🇪", continent: "Europe" }],
  ["Switzerland", { flag: "🇨🇭", continent: "Europe" }]
]);
const countryCodesByName = new Map();
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
for (let firstLetter = 65; firstLetter <= 90; firstLetter += 1) {
  for (let secondLetter = 65; secondLetter <= 90; secondLetter += 1) {
    const code = String.fromCharCode(firstLetter, secondLetter);
    const name = regionNames.of(code);
    if (name && name !== code) countryCodesByName.set(name.toLowerCase(), code);
  }
}
[
  ["Aland", "AX"], ["Antigua and Barbuda", "AG"], ["Bahamas", "BS"], ["Bolivia", "BO"],
  ["Bosnia and Herzegovina", "BA"], ["Brunei", "BN"], ["Cabo Verde", "CV"], ["Czech Republic", "CZ"],
  ["Democratic Republic of the Congo", "CD"], ["East Timor", "TL"], ["Falkland Islands", "FK"],
  ["Federated States of Micronesia", "FM"], ["Heard Island and McDonald Islands", "HM"],
  ["Hong Kong S.A.R.", "HK"], ["Indian Ocean Territories", "IO"], ["Ivory Coast", "CI"],
  ["Laos", "LA"], ["Macao S.A.R", "MO"], ["Myanmar", "MM"], ["North Korea", "KP"],
  ["Northern Cyprus", "CY"], ["Republic of the Congo", "CG"], ["Russia", "RU"],
  ["Saint Barthelemy", "BL"], ["Saint Helena", "SH"], ["Saint Kitts and Nevis", "KN"],
  ["Saint Lucia", "LC"], ["Saint Martin", "MF"], ["Saint Pierre and Miquelon", "PM"],
  ["Saint Vincent and the Grenadines", "VC"], ["São Tomé and Principe", "ST"],
  ["South Georgia and the Islands", "GS"], ["South Korea", "KR"], ["Syria", "SY"],
  ["Taiwan", "TW"], ["Tanzania", "TZ"], ["The Bahamas", "BS"], ["Timor-Leste", "TL"],
  ["Trinidad and Tobago", "TT"], ["Turks and Caicos Islands", "TC"], ["Turkey", "TR"],
  ["United States of America", "US"], ["United States Virgin Islands", "VI"],
  ["Vatican", "VA"], ["Vatican City", "VA"], ["Venezuela", "VE"], ["Vietnam", "VN"],
  ["Wallis and Futuna", "WF"], ["Côte d'Ivoire", "CI"], ["Czechia", "CZ"],
  ["Eswatini", "SZ"], ["Hong Kong", "HK"], ["Macau", "MO"], ["Sao Tome and Principe", "ST"],
  ["Timor-Leste", "TL"], ["Türkiye", "TR"], ["Congo", "CG"]
].forEach(([name, code]) => countryCodesByName.set(name.toLowerCase(), code));

function countryFlagCode(name) {
  const countryName = mapNameAliases[name] || name;
  return countryCodesByName.get(countryName.toLowerCase()) || countryCodesByName.get(name.toLowerCase()) || "";
}

function countryFlag(name) {
  const code = countryFlagCode(name);
  return code ? [...code].map((letter) => String.fromCodePoint(letter.charCodeAt(0) + 127397)).join("") : "🌍";
}

function countryFlagImage(name, className = "country-flag") {
  const code = countryFlagCode(name);
  return code
    ? `<img class="${className}" src="https://flagcdn.com/w40/${code.toLowerCase()}.png" alt="">`
    : `<span class="${className}" aria-hidden="true">🌍</span>`;
}

const SIGNUP_REFERRAL_CODE = "MJMK261";
const localDemoHost = ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
const supabaseSettings = window.LIGHTSPEEDERS_SUPABASE || {};
const supabaseReady = Boolean(
  !localDemoHost &&
  window.supabase &&
  supabaseSettings.url &&
  supabaseSettings.publishableKey &&
  !supabaseSettings.url.includes("YOUR_PROJECT") &&
  !supabaseSettings.publishableKey.includes("YOUR_")
);
const supabaseClient = supabaseReady
  ? window.supabase.createClient(supabaseSettings.url, supabaseSettings.publishableKey)
  : null;

let currentUser = null;
let currentProfile = null;
let isDemoMode = false;
let visited = [];
let wishlist = [];
let profiles = [];
let addMode = "visited";
let explorerMode = "personal";
let explorerCountry = "";
let selectedRecommendationCountry = "";
let toastTimer;
let loadingUserId = "";

const countryList = document.querySelector("#country-list");
const wishlistList = document.querySelector("#wishlist-list");
const countryDialog = document.querySelector("#country-dialog");
const countryNameInput = document.querySelector("#country-name");
const countryPicker = document.querySelector("#country-picker");
const countryPickerToggle = document.querySelector("#country-picker-toggle");
const countryOptions = document.querySelector("#country-options");
const recommendationFields = {
  food: {
    input: document.querySelector("#food-recommendation"),
    countryProperty: "foodRecommendation",
    databaseColumn: "food_recommendation",
    label: "FOOD / DRINKS"
  },
  place: {
    input: document.querySelector("#place-recommendation"),
    countryProperty: "placeRecommendation",
    databaseColumn: "place_recommendation",
    label: "PLACES TO VISIT"
  },
  activity: {
    input: document.querySelector("#activity-recommendation"),
    countryProperty: "activityRecommendation",
    databaseColumn: "activity_recommendation",
    label: "ACTIVITIES"
  }
};
const dialogError = document.querySelector("#dialog-error");
const destinationInput = document.querySelector("#destination-input");
const globalSearch = document.querySelector("#destination-search");
const travelerList = document.querySelector("#traveler-list");
const explorerCountrySelect = document.querySelector("#explorer-country");
const authScreen = document.querySelector("#auth-screen");
const appShell = document.querySelector("#app-shell");
const profileDialog = document.querySelector("#profile-dialog");
const travelerDialog = document.querySelector("#traveler-dialog");
const countryRecommendationsDialog = document.querySelector("#country-recommendations-dialog");

explorerCountrySelect.insertAdjacentHTML("beforeend", selectableCountries
  .map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join(""));
document.querySelector("#profile-country").insertAdjacentHTML("beforeend", selectableCountries
  .map((name) => `<option value="${escapeHtml(name)}">${countryFlag(name)} ${escapeHtml(name)}</option>`).join(""));

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

let filteredCountryOptions = [];
let activeCountryOptionIndex = -1;

function renderCountryOptions(query = "") {
  const search = query.trim().toLowerCase();
  const selectedCountry = countryNameInput.value.trim().toLowerCase();
  filteredCountryOptions = selectableCountries.filter((name) => name.toLowerCase().includes(search));
  activeCountryOptionIndex = -1;
  countryNameInput.removeAttribute("aria-activedescendant");
  countryOptions.innerHTML = filteredCountryOptions.length
    ? filteredCountryOptions.map((name, index) => `
      <button class="country-option${name.toLowerCase() === selectedCountry ? " is-selected" : ""}" id="country-option-${index}" type="button" role="option" tabindex="-1" aria-selected="${name.toLowerCase() === selectedCountry}" data-country-option="${escapeHtml(name)}">${escapeHtml(name)}</button>
    `).join("")
    : '<p class="country-options-empty" role="status">No countries match that search.</p>';
}

function setCountryOptionsOpen(isOpen) {
  countryOptions.hidden = !isOpen;
  countryNameInput.setAttribute("aria-expanded", String(isOpen));
  countryPickerToggle.setAttribute("aria-expanded", String(isOpen));
}

function openCountryOptions(query = "") {
  renderCountryOptions(query);
  setCountryOptionsOpen(true);
}

function closeCountryOptions() {
  setCountryOptionsOpen(false);
  activeCountryOptionIndex = -1;
  countryNameInput.removeAttribute("aria-activedescendant");
}

function chooseCountryOption(name) {
  countryNameInput.value = name;
  syncCountryRecommendationFields();
  updateCountryDialogSubmit();
  closeCountryOptions();
  countryNameInput.focus();
}

function readRecommendationFields() {
  return Object.fromEntries(Object.entries(recommendationFields)
    .map(([key, field]) => [key, field.input.value.trim()]));
}

function syncCountryRecommendationFields() {
  const countryName = normalizeCountryName(countryNameInput.value) || "";
  if (countryName === selectedRecommendationCountry) return;
  selectedRecommendationCountry = countryName;
  const existingCountry = visited.find((country) => country.name.toLowerCase() === countryName.toLowerCase());
  Object.values(recommendationFields).forEach((field) => {
    field.input.value = existingCountry && typeof existingCountry[field.countryProperty] === "string"
      ? existingCountry[field.countryProperty]
      : "";
  });
}

function setActiveCountryOption(index) {
  if (!filteredCountryOptions.length) return;
  activeCountryOptionIndex = (index + filteredCountryOptions.length) % filteredCountryOptions.length;
  countryOptions.querySelectorAll(".country-option").forEach((option, optionIndex) => {
    option.classList.toggle("is-active", optionIndex === activeCountryOptionIndex);
  });
  const activeOption = countryOptions.querySelector(`#country-option-${activeCountryOptionIndex}`);
  countryNameInput.setAttribute("aria-activedescendant", activeOption.id);
  activeOption.scrollIntoView({ block: "nearest" });
}

function renderCountries() {
  const sortedVisits = [...visited].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
  countryList.innerHTML = sortedVisits.length
    ? sortedVisits.map((country) => {
      const recommendationCount = countryRecommendationValues(country)
        .filter((recommendation) => recommendation.value).length;
      return `<div class="country-chip">
        <div class="country-chip-header">
          ${countryFlagImage(country.name)}
          <div><strong>${escapeHtml(country.name)}</strong><span>${escapeHtml(country.visited || "JUST ADDED")}</span></div>
          <button class="country-remove" data-remove-country="${escapeHtml(country.name)}" aria-label="Remove ${escapeHtml(country.name)} from countries you’ve been to">×</button>
        </div>
        <button class="country-tips-view" type="button" data-view-country-recommendations="${escapeHtml(country.name)}" aria-label="${recommendationCount ? "View" : "Add"} recommendations for ${escapeHtml(country.name)}">
          <span>${recommendationCount ? "View recommendations" : "Add recommendations"}</span>
          <small>${recommendationCount ? `${recommendationCount} ${recommendationCount === 1 ? "tip" : "tips"}` : "No tips yet"}</small>
          <span aria-hidden="true">→</span>
        </button>
      </div>`;
    }).join("")
    : '<p class="empty-state">Your next adventure goes here. Add a country to get started.</p>';
  const continents = new Set(visited.map((country) => (flagByCountry[country.name] || {}).continent).filter(Boolean));
  document.querySelector("#country-total").textContent = visited.length;
  const visitedFlags = [...visited].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)).slice(0, 7);
  const flagsContainer = document.querySelector("#visited-country-flags");
  const lastVisited = latestVisitedCountry(visited);
  document.querySelector("#last-visited-country").innerHTML = lastVisited
    ? `${countryFlagImage(lastVisited.name, "last-country-flag")}<span>${escapeHtml(lastVisited.name)}</span>`
    : "No trips yet";
  document.querySelector("#last-trip-date").textContent = lastVisited
    ? formatTravelDate(lastVisited.addedAt)
    : "ADD YOUR FIRST TRIP";
  flagsContainer.setAttribute("aria-label", `${visited.length} countries you’ve been to`);
  flagsContainer.innerHTML = visitedFlags.length
    ? `${visitedFlags.map((country) => `<span title="${escapeHtml(country.name)}" role="img" aria-label="${escapeHtml(country.name)}">${countryFlagImage(country.name)}</span>`).join("")}${visited.length > visitedFlags.length ? `<span class="more-flags">+${visited.length - visitedFlags.length}</span>` : ""}`
    : '<span class="empty-flags">Add your first stamp</span>';
  document.querySelector("#continent-total").textContent = continents.size;
  document.querySelectorAll(".continent-dots i").forEach((dot, index) => {
    dot.classList.toggle("explored", index < continents.size);
  });
  document.querySelector("#nav-country-count").textContent = visited.length;
  document.querySelector(".text-button[data-view='my-map']").textContent = `All ${visited.length} countries  →`;
  document.querySelector(".map-caption strong").textContent = `${visited.length} countries`;
  renderMaps();
}

function countryRecommendationValues(country) {
  return Object.values(recommendationFields).map((field) => ({
    label: field.label,
    value: typeof country[field.countryProperty] === "string" ? country[field.countryProperty].trim() : ""
  }));
}

function latestVisitedCountry(countries) {
  return countries.find((country) => country.isLatest)
    || [...countries].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0))[0]
    || null;
}

function formatTravelDate(timestamp) {
  const date = new Date(Number(timestamp));
  if (!Number.isFinite(date.getTime()) || date.getTime() <= 0) return "DATE NOT RECORDED";
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }).toUpperCase();
}

function ensureLatestVisit() {
  if (visited.some((country) => country.isLatest) || !visited.length) return;
  const mostRecent = [...visited].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0))[0];
  mostRecent.isLatest = true;
}

function renderMaps() {
  const visitedNames = new Set(visited.map((country) => mapNameAliases[country.name] || country.name));
  const visitorCounts = new Map();
  visibleProfiles().forEach((traveler) => {
    traveler.countries.forEach((name) => {
      const mapName = mapNameAliases[name] || name;
      visitorCounts.set(mapName, (visitorCounts.get(mapName) || 0) + 1);
    });
  });
  renderCountryLayer("#map-countries", "personal", "data-map-country", visitedNames, visitorCounts);
  renderCountryLayer("#explorer-map-countries", explorerMode, "data-explorer-country", visitedNames, visitorCounts);
}

function renderCountryLayer(selector, mode, countryAttribute, visitedNames, visitorCounts) {
  const layer = document.querySelector(selector);
  if (!layer) return;
  const isCommunity = mode === "community";
  layer.innerHTML = WORLD_MAP_PATHS.map(({ name, path }) => {
    const countryName = mapNameAliases[name] || name;
    const visitorCount = visitorCounts.get(countryName) || 0;
    const hasBeenVisited = isCommunity ? visitorCount > 0 : visitedNames.has(countryName);
    const selected = countryName === explorerCountry && countryAttribute === "data-explorer-country";
    const selectable = selectableCountries.includes(countryName);
    const classNames = ["country-shape"];
    if (!selectable) classNames.push("map-only-country");
    if (hasBeenVisited) classNames.push(isCommunity ? "community-country" : "visited-country");
    if (selected) classNames.push("selected-country");
    const description = isCommunity
      ? `${countryName}: ${visitorCount} traveler${visitorCount === 1 ? "" : "s"}`
      : visitedNames.has(countryName) ? `${countryName}: you’ve been here` : `${countryName}: not on your map yet`;
    if (!countryAttribute) classNames.push("traveler-static-country");
    const interactionAttributes = countryAttribute && selectable
      ? `${countryAttribute}="${escapeHtml(countryName)}" tabindex="0" role="button" aria-label="${escapeHtml(description)}"`
      : 'aria-hidden="true"';
    return `<path class="${classNames.join(" ")}" ${interactionAttributes} d="${path}"><title>${escapeHtml(description)}</title></path>`;
  }).join("");
}

function setupExplorerMap() {
  const map = document.querySelector("#map-panel .world-map").cloneNode(true);
  const title = map.querySelector("title");
  title.id = "explorer-svg-title";
  title.textContent = "Interactive world map with country boundaries";
  map.setAttribute("aria-labelledby", title.id);
  map.querySelector("#map-dots").id = "explorer-map-dots";
  map.querySelector("rect").setAttribute("fill", "url(#explorer-map-dots)");
  map.querySelector("#map-countries").id = "explorer-map-countries";
  document.querySelector("#explorer-map-host").replaceChildren(map);
}

function renderExplorerTravelers() {
  const title = document.querySelector("#explorer-results-title");
  const count = document.querySelector("#explorer-results-count");
  const list = document.querySelector("#explorer-traveler-list");
  const recommendationBoard = document.querySelector("#recommendation-board");
  if (!explorerCountry) {
    title.textContent = "Choose a country to get started";
    count.textContent = "";
    list.innerHTML = '<p class="empty-state">Pick a country above or select a map pin.</p>';
    recommendationBoard.hidden = true;
    return;
  }

  renderRecommendationBoard(explorerCountry);
  const matchingTravelers = visibleProfiles().filter((traveler) => traveler.countries.includes(explorerCountry));
  title.textContent = `Travelers who’ve been to ${explorerCountry}`;
  count.textContent = `${matchingTravelers.length} ${matchingTravelers.length === 1 ? "traveler" : "travelers"}`;
  list.innerHTML = matchingTravelers.length
    ? matchingTravelers.map(profileCardMarkup).join("")
    : `<p class="empty-state">No traveler profiles list ${escapeHtml(explorerCountry)} yet. Try another country.</p>`;
}

function renderRecommendationBoard(countryName) {
  const categories = [
    ["food", "FOOD / DRINKS"],
    ["place", "PLACES TO VISIT"],
    ["activity", "ACTIVITIES"]
  ];
  const recommendationGroups = new Map(categories.map(([key]) => [key, new Map()]));
  visibleProfiles().forEach((profile) => {
    (profile.travelRecommendations || [])
      .filter((trip) => trip.country === countryName)
      .forEach((trip) => {
        categories.forEach(([key]) => {
          const text = typeof trip[key] === "string" ? trip[key].trim().replace(/\s+/g, " ") : "";
          if (!text) return;
          const normalized = text.toLocaleLowerCase();
          const recommendations = recommendationGroups.get(key);
          if (!recommendations.has(normalized)) {
            recommendations.set(normalized, { text, travelers: new Set() });
          }
          recommendations.get(normalized).travelers.add(profile.id);
        });
      });
  });

  document.querySelector("#recommendation-board-title").textContent = `Top picks in ${countryName}`;
  document.querySelector("#recommendation-board-country").textContent = countryFlag(countryName);
  document.querySelector("#recommendation-categories").innerHTML = categories.map(([key, label]) => {
    const topRecommendation = [...recommendationGroups.get(key).values()]
      .sort((a, b) => b.travelers.size - a.travelers.size || a.text.localeCompare(b.text))[0];
    return `<article class="recommendation-category">
      <div class="recommendation-category-heading"><span>${label}</span><small>MOST SHARED</small></div>
      ${topRecommendation
        ? `<p class="recommendation-pick">${escapeHtml(topRecommendation.text)}</p><p class="recommendation-count">${topRecommendation.travelers.size} ${topRecommendation.travelers.size === 1 ? "traveler" : "travelers"}</p>`
        : '<p class="recommendation-empty">No public tips shared yet.</p>'}
    </article>`;
  }).join("");
  document.querySelector("#recommendation-board").hidden = false;
}

function updateExplorerCountry(name) {
  explorerCountry = name;
  explorerCountrySelect.value = name;
  renderExplorerTravelers();
  renderMaps();
}

function updateExplorerMode(mode) {
  explorerMode = mode;
  const isCommunity = mode === "community";
  document.querySelectorAll("[data-explorer-mode]").forEach((button) => {
    const active = button.dataset.explorerMode === mode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
  document.querySelector("#explorer-map-panel").setAttribute("aria-labelledby", isCommunity ? "community-map-tab" : "personal-map-tab");
  document.querySelector("#explorer-map-eyebrow").textContent = isCommunity ? "LIGHTSPEEDERS COMMUNITY" : "YOUR FOOTPRINT";
  document.querySelector("#explorer-map-title").textContent = isCommunity ? "Community scratch map" : "Your scratch map";
  document.querySelector("#explorer-map-total").textContent = isCommunity
    ? `${new Set(visibleProfiles().flatMap((traveler) => traveler.countries)).size} countries explored`
    : `Been to ${visited.length} countries`;
  document.querySelector("#explorer-mode-caption").textContent = isCommunity
    ? "Places shared by public profiles"
    : "Just places you’ve been";
  document.querySelector("#explorer-map-legend").innerHTML = isCommunity
    ? '<span><i class="legend-community"></i> Public traveler visits</span>'
    : '<span><i class="legend-visited"></i> Countries you’ve been to</span>';
  document.querySelector("#community-data-note").hidden = !isCommunity;
  renderMaps();
}

function renderWishlist() {
  wishlistList.innerHTML = wishlist.length
    ? wishlist.slice(0, 4).map((place) => {
      return `<div class="wishlist-item">${countryFlagImage(place.name, "wishlist-flag")}<div><strong>${escapeHtml(place.name)}</strong><small>${escapeHtml(place.note || "A place to explore")}</small></div><button class="wishlist-remove" data-remove-wishlist="${escapeHtml(place.name)}" aria-label="Remove ${escapeHtml(place.name)} from wishlist">×</button></div>`;
    }).join("")
    : '<p class="empty-state">No dream destinations yet. Add one for later.</p>';
  document.querySelector("#nav-wishlist-count").textContent = wishlist.length;
}

function renderTravelers(query = "") {
  const cleanQuery = query.trim().toLowerCase();
  const matches = cleanQuery
    ? visibleProfiles().filter((traveler) =>
      traveler.countries.some((country) => country.toLowerCase().includes(cleanQuery)) ||
      traveler.location.toLowerCase().includes(cleanQuery) ||
      traveler.display_name.toLowerCase().includes(cleanQuery) ||
      traveler.username.toLowerCase().includes(cleanQuery)
    )
    : visibleProfiles().slice(0, 3);
  document.querySelector("#results-label").textContent = cleanQuery
    ? matches.length ? `PEOPLE WHO KNOW ${cleanQuery.toUpperCase()}` : "NO MATCHES JUST YET"
    : "TRAVELERS WHO'VE BEEN THERE";
  document.querySelector("#clear-search").hidden = !cleanQuery;
  travelerList.innerHTML = matches.length
    ? matches.slice(0, 3).map(profileCardMarkup).join("")
    : '<p class="empty-state">No travelers match yet. Try another destination.</p>';
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

function openDialog(mode) {
  addMode = mode;
  const isWishlist = mode === "wishlist";
  const latestCountryToggle = document.querySelector("#latest-country-toggle");
  latestCountryToggle.hidden = isWishlist;
  document.querySelector("#travel-recommendations").hidden = isWishlist;
  document.querySelector("#is-latest-country").checked = false;
  document.querySelector("#dialog-title").textContent = isWishlist ? "Where do you dream of going?" : "Where have you been?";
  document.querySelector("#dialog-description").textContent = isWishlist
    ? "Save a place for later. You can always add it to your map when you get there."
    : "Add a country to your travel story. Your map will update as you go.";
  countryNameInput.value = "";
  selectedRecommendationCountry = "";
  Object.values(recommendationFields).forEach((field) => { field.input.value = ""; });
  updateCountryDialogSubmit();
  dialogError.textContent = "";
  countryDialog.showModal();
  countryNameInput.focus();
}

function openCountryRecommendationEditor(name) {
  openDialog("visited");
  countryNameInput.value = name;
  syncCountryRecommendationFields();
  updateCountryDialogSubmit();
  const hasRecommendations = Object.values(recommendationFields)
    .some((field) => field.input.value.trim());
  document.querySelector("#dialog-title").textContent = hasRecommendations
    ? `Edit tips for ${name}`
    : `Add tips for ${name}`;
  document.querySelector("#dialog-description").textContent = `Share food, places, or activities you recommend from your trip to ${name}.`;
  recommendationFields.food.input.focus();
}

function openCountryRecommendationDetails(name) {
  const country = visited.find((item) => item.name === name);
  if (!country) {
    showToast("That country is no longer on your map.");
    return;
  }
  const recommendations = countryRecommendationValues(country);
  const hasRecommendations = recommendations.some((recommendation) => recommendation.value);
  document.querySelector("#country-recommendations-title").textContent = country.name;
  document.querySelector("#country-recommendations-flag").innerHTML = countryFlagImage(country.name, "recommendation-detail-flag");
  document.querySelector("#country-recommendations-content").innerHTML = recommendations.map(({ label, value }) => `
    <article class="recommendation-detail-category">
      <p class="eyebrow">${label}</p>
      <p class="${value ? "recommendation-detail-value" : "recommendation-detail-empty"}">${value ? escapeHtml(value) : "No recommendation added yet."}</p>
    </article>
  `).join("");
  const editButton = document.querySelector("#edit-country-recommendations-button");
  editButton.dataset.editCountryRecommendations = country.name;
  editButton.innerHTML = `${hasRecommendations ? "Edit recommendations" : "Add recommendations"} <span>→</span>`;
  countryRecommendationsDialog.showModal();
}

function updateCountryDialogSubmit() {
  const isWishlist = addMode === "wishlist";
  const name = normalizeCountryName(countryNameInput.value);
  const isExistingVisit = name && visited.find((country) => country.name.toLowerCase() === name.toLowerCase());
  const isMarkingExistingLatest = isExistingVisit && document.querySelector("#is-latest-country").checked;
  document.querySelector("#dialog-submit").innerHTML = isWishlist
    ? 'Add to my wishlist <span>→</span>'
    : isExistingVisit
      ? isMarkingExistingLatest ? 'Save tips & mark latest <span>→</span>' : 'Save travel tips <span>→</span>'
      : 'Add to my map <span>→</span>';
}

function normalizeCountryName(value) {
  const normalized = value.trim().toLowerCase();
  const matchingCountry = selectableCountries.find((country) => country.toLowerCase() === normalized);
  if (matchingCountry) return matchingCountry;
  const alias = Object.entries(mapNameAliases).find(([name]) => name.toLowerCase() === normalized);
  return alias
    ? selectableCountries.find((country) => country.toLowerCase() === alias[1].toLowerCase()) || null
    : null;
}

function visibleProfiles() {
  return profiles.filter((profile) => profile.is_public);
}

function profileInitials(profile) {
  return (profile.display_name || profile.username || "?")
    .split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function safeAvatarUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function profileAvatarMarkup(profile, className = "traveler-photo") {
  const initials = escapeHtml(profileInitials(profile));
  const image = safeAvatarUrl(profile.avatar_url);
  return image
    ? `<img class="${className}" src="${escapeHtml(image)}" alt="">`
    : `<span class="avatar-initials ${className}">${initials}</span>`;
}

function profileCardMarkup(profile) {
  const homeLocation = profile.home_country
    ? `${countryFlagImage(profile.home_country, "traveler-location-flag")} ${escapeHtml(profile.home_country)}`
    : escapeHtml(profile.location || "");
  return `<button class="traveler-row" type="button" data-profile-id="${escapeHtml(profile.id)}">
    ${profileAvatarMarkup(profile)}
    <span class="traveler-info"><strong>${escapeHtml(profile.display_name)}</strong><span>${escapeHtml(profile.bio || `@${profile.username}`)}</span></span>
    <span class="traveler-location">${homeLocation}</span>
  </button>`;
}

function renderProfileHeader() {
  const name = currentProfile.display_name || currentProfile.username;
  document.querySelector("#sidebar-name").textContent = name;
  const sidebarLocation = document.querySelector("#sidebar-location");
  if (currentProfile.home_country) {
    sidebarLocation.innerHTML = `${countryFlagImage(currentProfile.home_country, "location-flag")} ${escapeHtml(currentProfile.home_country)}`;
  } else {
    sidebarLocation.textContent = currentProfile.location || `@${currentProfile.username}`;
  }
  document.querySelector("#profile-visibility-label").textContent = currentProfile.is_public ? "Your profile is public" : "Your profile is private";
  document.querySelector("#page-title").innerHTML = `You’ve been places, <span>${escapeHtml(name)}.</span>`;
  const avatarUrl = safeAvatarUrl(currentProfile.avatar_url);
  const sidebarAvatar = document.querySelector("#sidebar-avatar");
  const topAvatar = document.querySelector("#top-avatar");
  const sidebarInitials = document.querySelector("#sidebar-initials");
  const topInitials = document.querySelector("#top-avatar-initials");
  sidebarAvatar.hidden = !avatarUrl;
  topAvatar.hidden = !avatarUrl;
  sidebarInitials.hidden = Boolean(avatarUrl);
  topInitials.hidden = Boolean(avatarUrl);
  sidebarInitials.textContent = profileInitials(currentProfile);
  topInitials.textContent = profileInitials(currentProfile);
  if (avatarUrl) {
    sidebarAvatar.src = avatarUrl;
    topAvatar.src = avatarUrl;
  }
}

function syncOwnTravelData() {
  const ownProfile = profiles.find((profile) => profile.id === currentUser.id);
  if (!ownProfile) return;
  Object.assign(ownProfile, currentProfile);
  ownProfile.countries = visited.map((country) => country.name);
  ownProfile.travelRecommendations = visited.map((country) => ({
    country: country.name,
    food: country.foodRecommendation || "",
    place: country.placeRecommendation || "",
    activity: country.activityRecommendation || ""
  }));
  const latestTrip = latestVisitedCountry(visited);
  ownProfile.latestCountry = latestTrip?.name || "";
  ownProfile.latestCountryAddedAt = latestTrip?.addedAt || 0;
}

function saveLocalDemoState() {
  try {
    localStorage.setItem("lightspeeders-local-demo", JSON.stringify({
      profile: currentProfile,
      visited,
      wishlist
    }));
  } catch (error) {
    console.error("Could not save local demo data", error);
    showToast("Demo changes work for this session but could not be saved in this browser.");
  }
}

function readLocalDemoState() {
  try {
    const saved = localStorage.getItem("lightspeeders-local-demo");
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error("Could not read local demo data", error);
    showToast("Saved demo data could not be read; starting with sample data.");
    return null;
  }
}

function renderSignedInApp() {
  renderProfileHeader();
  document.querySelector("#demo-banner").hidden = !isDemoMode;
  authScreen.hidden = true;
  appShell.hidden = false;
  renderCountries();
  renderWishlist();
  renderTravelers(destinationInput.value);
  renderExplorerTravelers();
  updateExplorerMode(explorerMode);
}

function setAuthMessage(message, isError = false) {
  const output = document.querySelector("#auth-message");
  output.textContent = message;
  output.classList.toggle("error", isError);
}

function setAuthMode(mode) {
  const signingUp = mode === "signup";
  document.querySelector("#signin-tab").classList.toggle("active", !signingUp);
  document.querySelector("#signup-tab").classList.toggle("active", signingUp);
  document.querySelector("#signin-tab").setAttribute("aria-selected", String(!signingUp));
  document.querySelector("#signup-tab").setAttribute("aria-selected", String(signingUp));
  document.querySelector("#signin-form").hidden = signingUp;
  document.querySelector("#signup-form").hidden = !signingUp;
  setAuthMessage("");
}

function reportActionError(error, message) {
  console.error(message, error);
  showToast(message);
}

function startLocalDemo() {
  if (!localDemoHost) return;
  const saved = readLocalDemoState();
  const savedProfile = saved && saved.profile && typeof saved.profile === "object" ? saved.profile : {};
  const username = typeof savedProfile.username === "string" && /^[a-z0-9_]{3,24}$/i.test(savedProfile.username)
    ? savedProfile.username.toLowerCase()
    : localDemoProfile.username;
  currentUser = { id: localDemoProfile.id };
  currentProfile = {
    ...localDemoProfile,
    username,
    display_name: typeof savedProfile.display_name === "string" && savedProfile.display_name.trim()
      ? savedProfile.display_name.trim().slice(0, 60)
      : localDemoProfile.display_name,
    home_country: typeof savedProfile.home_country === "string"
      ? normalizeCountryName(savedProfile.home_country) || ""
      : localDemoProfile.home_country,
    location: typeof savedProfile.location === "string" ? savedProfile.location.slice(0, 80) : localDemoProfile.location,
    bio: typeof savedProfile.bio === "string" ? savedProfile.bio.slice(0, 240) : localDemoProfile.bio,
    avatar_url: typeof savedProfile.avatar_url === "string" && safeAvatarUrl(savedProfile.avatar_url)
      ? safeAvatarUrl(savedProfile.avatar_url)
      : null,
    is_public: typeof savedProfile.is_public === "boolean" ? savedProfile.is_public : true
  };
  visited = Array.isArray(saved && saved.visited)
    ? saved.visited.filter((item) => item && typeof item.name === "string" && normalizeCountryName(item.name))
      .map((item) => ({
        id: item.id,
        name: normalizeCountryName(item.name),
        visited: typeof item.visited === "string" ? item.visited.slice(0, 40) : "JUST ADDED",
        addedAt: Number.isFinite(item.addedAt) ? item.addedAt : Date.now(),
        isLatest: item.isLatest === true,
        foodRecommendation: typeof item.foodRecommendation === "string" ? item.foodRecommendation.trim().slice(0, 120) : "",
        placeRecommendation: typeof item.placeRecommendation === "string" ? item.placeRecommendation.trim().slice(0, 120) : "",
        activityRecommendation: typeof item.activityRecommendation === "string" ? item.activityRecommendation.trim().slice(0, 120) : ""
      }))
    : localDemoVisited.map((item) => ({ ...item }));
  ensureLatestVisit();
  wishlist = Array.isArray(saved && saved.wishlist)
    ? saved.wishlist.filter((item) => item && typeof item.name === "string" && normalizeCountryName(item.name))
      .map((item) => ({
        name: normalizeCountryName(item.name),
        note: typeof item.note === "string" ? item.note.slice(0, 120) : "A place to explore"
      }))
    : localDemoWishlist.map((item) => ({ ...item }));
  profiles = [
    { ...currentProfile, countries: visited.map((country) => country.name), travelRecommendations: [] },
    ...localDemoTravelers.map((profile) => ({
      ...profile,
      countries: [...profile.countries],
      latestCountry: profile.latestCountry || profile.countries[0] || "",
      travelRecommendations: []
    }))
  ];
  isDemoMode = true;
  syncOwnTravelData();
  renderSignedInApp();
}

async function loadAccount(user) {
  if (loadingUserId === user.id) return;
  loadingUserId = user.id;
  isDemoMode = false;
  currentUser = user;
  try {
    const { data: profile, error: profileError } = await supabaseClient
      .from("profiles")
      .select("id, username, display_name, home_country, location, bio, avatar_url, is_public")
      .eq("id", user.id)
      .single();
    if (profileError) throw profileError;
    currentProfile = profile;
    const { data: travelEntries, error: travelError } = await supabaseClient
      .from("travel_entries")
      .select("id, user_id, country, status, created_at, is_latest, food_recommendation, place_recommendation, activity_recommendation");
    if (travelError) throw travelError;

    profiles = [];
    profiles.push({
      ...profile,
      countries: [],
      travelRecommendations: [],
      latestCountry: "",
      latestCountryIsExplicit: false,
      latestCountryAddedAt: 0
    });
    const { data: publicProfiles, error: profilesError } = await supabaseClient
      .from("profiles")
      .select("id, username, display_name, home_country, location, bio, avatar_url, is_public")
      .eq("is_public", true);
    if (profilesError) throw profilesError;
    (publicProfiles || []).forEach((item) => {
      if (!profiles.some((profileItem) => profileItem.id === item.id)) {
        profiles.push({
          ...item,
          countries: [],
          travelRecommendations: [],
          latestCountry: "",
          latestCountryIsExplicit: false,
          latestCountryAddedAt: 0
        });
      }
    });
    (travelEntries || []).forEach((entry) => {
      const owner = profiles.find((item) => item.id === entry.user_id);
      if (!owner) return;
      if (entry.status === "visited") {
        const countryName = normalizeCountryName(entry.country) || entry.country;
        const addedAt = Date.parse(entry.created_at);
        owner.countries.push(countryName);
        owner.travelRecommendations.push({
          country: countryName,
          food: entry.food_recommendation || "",
          place: entry.place_recommendation || "",
          activity: entry.activity_recommendation || ""
        });
        if (entry.is_latest) {
          owner.latestCountry = countryName;
          owner.latestCountryIsExplicit = true;
          owner.latestCountryAddedAt = addedAt;
        } else if (!owner.latestCountryIsExplicit && addedAt >= owner.latestCountryAddedAt) {
          owner.latestCountry = countryName;
          owner.latestCountryAddedAt = addedAt;
        }
      }
    });
    const ownEntries = (travelEntries || []).filter((entry) => entry.user_id === user.id);
    visited = ownEntries.filter((entry) => entry.status === "visited").map((entry) => ({
      id: entry.id,
      name: normalizeCountryName(entry.country) || entry.country,
      visited: new Date(entry.created_at).toLocaleDateString(undefined, { month: "short", year: "numeric" }).toUpperCase(),
      addedAt: Date.parse(entry.created_at),
      isLatest: entry.is_latest,
      foodRecommendation: entry.food_recommendation || "",
      placeRecommendation: entry.place_recommendation || "",
      activityRecommendation: entry.activity_recommendation || ""
    }));
    ensureLatestVisit();
    wishlist = ownEntries.filter((entry) => entry.status === "wishlist").map((entry) => ({
      name: normalizeCountryName(entry.country) || entry.country,
      note: "A place to explore"
    }));
    profiles.forEach((item) => {
      item.countries = [...new Set(item.countries)];
      delete item.latestCountryIsExplicit;
    });
    renderSignedInApp();
  } finally {
    loadingUserId = "";
  }
}

function clearAccount() {
  currentUser = null;
  currentProfile = null;
  isDemoMode = false;
  profiles = [];
  visited = [];
  wishlist = [];
  loadingUserId = "";
  document.querySelector("#demo-banner").hidden = true;
  appShell.hidden = true;
  authScreen.hidden = false;
  if (localDemoHost) {
    document.querySelector("#local-demo-panel").hidden = false;
  } else {
    setAuthMode("signin");
  }
}

function openProfileEditor() {
  document.querySelector("#profile-name").value = currentProfile.display_name || "";
  document.querySelector("#profile-username").value = currentProfile.username || "";
  document.querySelector("#profile-country").value = normalizeCountryName(currentProfile.home_country || "") || "";
  document.querySelector("#profile-location").value = currentProfile.location || "";
  document.querySelector("#profile-avatar").value = currentProfile.avatar_url || "";
  document.querySelector("#profile-bio").value = currentProfile.bio || "";
  document.querySelector("#profile-public").checked = currentProfile.is_public;
  document.querySelector("#profile-error").textContent = "";
  profileDialog.showModal();
}

function openTravelerProfile(profileId) {
  const profile = profiles.find((item) => item.id === profileId);
  if (!profile) return;
  const places = profile.countries.length
    ? `<ul class="profile-country-list">${profile.countries.map((country) => {
      return `<li>${countryFlagImage(country, "profile-country-flag")} ${escapeHtml(country)}</li>`;
    }).join("")}</ul>`
    : '<p class="empty-state">No countries shared yet.</p>';
  const latestTripDate = Number.isFinite(profile.latestCountryAddedAt) && profile.latestCountryAddedAt > 0
    ? formatTravelDate(profile.latestCountryAddedAt)
    : "DATE NOT SHARED";
  const latestTrip = profile.latestCountry
    ? `<div class="traveler-latest-pass">
        <div class="traveler-latest-country">${countryFlagImage(profile.latestCountry, "profile-country-flag")}<span>${escapeHtml(profile.latestCountry)}</span></div>
        <div class="traveler-latest-date"><span>TRAVEL DATE</span><strong>${escapeHtml(latestTripDate)}</strong></div>
      </div>`
    : '<p class="traveler-latest-empty">No latest trip shared yet.</p>';
  document.querySelector("#traveler-profile-content").innerHTML = `
    <div class="traveler-profile-header">
      ${profileAvatarMarkup(profile, "profile-large-avatar")}
      <p class="eyebrow">PASSPORT HOLDER</p>
      <h2>${escapeHtml(profile.display_name)}</h2>
      <p class="profile-username">@${escapeHtml(profile.username)}</p>
      ${profile.home_country ? `<p class="profile-location">${countryFlagImage(profile.home_country, "profile-country-flag")} ${escapeHtml(profile.home_country)}</p>` : ""}
      ${profile.location ? `<p class="profile-location">${escapeHtml(profile.location)}</p>` : ""}
      ${profile.bio ? `<p class="profile-bio">${escapeHtml(profile.bio)}</p>` : ""}
    </div>
    <section class="traveler-latest-section" aria-label="Last trip">
      <div class="traveler-latest-heading"><p class="eyebrow">LAST TRIP</p><span>TRAVEL RECORD</span></div>
      ${latestTrip}
    </section>
    <section class="traveler-map-section" aria-label="Traveler scratch map">
      <p class="eyebrow">SCRATCH MAP</p>
      <div class="traveler-scratch-map" id="traveler-scratch-map"></div>
      <div class="traveler-map-legend"><i class="legend-visited"></i> Countries they’ve been to</div>
    </section>
    <h3 class="profile-section-title">Countries they’ve been to <span>${profile.countries.length}</span></h3>
    ${places}`;
  const map = document.querySelector("#map-panel .world-map").cloneNode(true);
  const title = map.querySelector("#map-title");
  title.id = "traveler-map-title";
  title.textContent = `${profile.display_name}’s scratch map`;
  map.setAttribute("aria-labelledby", title.id);
  map.querySelector("#map-dots").id = "traveler-map-dots";
  map.querySelector("rect").setAttribute("fill", "url(#traveler-map-dots)");
  map.querySelector("#map-countries").id = "traveler-map-countries";
  document.querySelector("#traveler-scratch-map").replaceChildren(map);
  const travelerVisitedNames = new Set(profile.countries.map((name) => mapNameAliases[name] || name));
  renderCountryLayer("#traveler-map-countries", "personal", null, travelerVisitedNames, new Map());
  travelerDialog.showModal();
}

function showView(view) {
  const labels = { "my-map": "My map", explorer: "Explorer", wishlist: "Wishlist", profile: "Profile" };
  document.querySelectorAll(".nav-link[data-view]").forEach((link) => link.classList.toggle("active", link.dataset.view === view));
  document.querySelector("#breadcrumb-current").textContent = labels[view];
  const isExplorer = view === "explorer";
  document.querySelector("#dashboard-view").hidden = isExplorer;
  document.querySelector("#explorer-view").hidden = !isExplorer;
  const showWishlist = view === "wishlist";
  const detailsLayout = document.querySelector("#details-layout");
  detailsLayout.hidden = !showWishlist;
  detailsLayout.classList.toggle("single-panel", showWishlist);
  document.querySelector("#wishlist-detail").hidden = !showWishlist;
  if (isExplorer) {
    renderExplorerTravelers();
    renderMaps();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (view === "wishlist") {
    document.querySelector("#page-title").innerHTML = 'One day, <span>somewhere new.</span>';
    document.querySelector("#page-subtitle").textContent = "All the places you’re saving for your next chapter.";
    document.querySelector("#wishlist-list").scrollIntoView({ behavior: "smooth", block: "center" });
  } else if (view === "my-map") {
    document.querySelector("#page-title").innerHTML = 'The world, <span>your way.</span>';
    document.querySelector("#page-subtitle").textContent = "Every country has a story. Here are the ones you’ve collected.";
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    renderProfileHeader();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (view === "profile") openProfileEditor();
  }
}

function setFormBusy(form, busy) {
  form.querySelectorAll("button[type='submit']").forEach((button) => {
    button.disabled = busy;
    button.setAttribute("aria-busy", String(busy));
  });
}

document.querySelector("#signin-tab").addEventListener("click", () => setAuthMode("signin"));
document.querySelector("#signup-tab").addEventListener("click", () => setAuthMode("signup"));

document.querySelector("#signin-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  setFormBusy(form, true);
  setAuthMessage("");
  try {
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: document.querySelector("#signin-email").value.trim(),
      password: document.querySelector("#signin-password").value
    });
    if (error) throw error;
    setAuthMessage("Signing you in…");
  } catch (error) {
    console.error("Sign-in failed", error);
    setAuthMessage(error.message || "Could not sign in. Please try again.", true);
  } finally {
    setFormBusy(form, false);
  }
});

document.querySelector("#signup-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  setFormBusy(form, true);
  setAuthMessage("");
  try {
    const username = document.querySelector("#signup-username").value.trim().toLowerCase();
    const displayName = document.querySelector("#signup-name").value.trim();
    const referralCode = document.querySelector("#signup-referral-code").value.trim().toUpperCase();
    if (referralCode !== SIGNUP_REFERRAL_CODE) {
      setAuthMessage("That referral code is not valid.", true);
      return;
    }
    const { data, error } = await supabaseClient.auth.signUp({
      email: document.querySelector("#signup-email").value.trim(),
      password: document.querySelector("#signup-password").value,
      options: { data: { username, display_name: displayName } }
    });
    if (error) throw error;
    if (!data.session) setAuthMode("signin");
    setAuthMessage(data.session
      ? "Account created. Welcome to Lightspeeders!"
      : "Check your email to confirm your account, then sign in.");
  } catch (error) {
    console.error("Account creation failed", error);
    setAuthMessage(error.message || "Could not create your account. Please try again.", true);
  } finally {
    setFormBusy(form, false);
  }
});

document.querySelector("#profile-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const errorOutput = document.querySelector("#profile-error");
  setFormBusy(form, true);
  errorOutput.textContent = "";
  try {
    const avatarValue = document.querySelector("#profile-avatar").value.trim();
    if (avatarValue && !safeAvatarUrl(avatarValue)) {
      throw new Error("Profile photo URLs must start with https://.");
    }
    const changes = {
      username: document.querySelector("#profile-username").value.trim().toLowerCase(),
      display_name: document.querySelector("#profile-name").value.trim(),
      home_country: document.querySelector("#profile-country").value,
      location: document.querySelector("#profile-location").value.trim(),
      avatar_url: avatarValue || null,
      bio: document.querySelector("#profile-bio").value.trim(),
      is_public: document.querySelector("#profile-public").checked
    };
    if (isDemoMode) {
      currentProfile = { ...currentProfile, ...changes };
      syncOwnTravelData();
      saveLocalDemoState();
    } else {
      const { data, error } = await supabaseClient.from("profiles")
        .update(changes).eq("id", currentUser.id)
        .select("id, username, display_name, home_country, location, bio, avatar_url, is_public").single();
      if (error) throw error;
      currentProfile = data;
      const existing = profiles.find((item) => item.id === data.id);
      if (existing) Object.assign(existing, data);
    }
    renderProfileHeader();
    renderTravelers(destinationInput.value);
    renderExplorerTravelers();
    renderMaps();
    profileDialog.close();
    showToast("Your profile has been updated.");
  } catch (error) {
    console.error("Profile update failed", error);
    errorOutput.textContent = error.message || "Could not save your profile. Please try again.";
  } finally {
    setFormBusy(form, false);
  }
});

document.querySelector("#add-country-button").addEventListener("click", () => openDialog("visited"));
document.querySelector("#add-wishlist").addEventListener("click", () => openDialog("wishlist"));
document.querySelector("#manage-visited-countries").addEventListener("click", () => {
  document.querySelector("#visited-countries-dialog").showModal();
});
countryNameInput.addEventListener("input", () => {
  syncCountryRecommendationFields();
  updateCountryDialogSubmit();
  dialogError.textContent = "";
  openCountryOptions(countryNameInput.value);
});
countryNameInput.addEventListener("click", () => {
  if (countryOptions.hidden) openCountryOptions();
});
countryNameInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    if (countryOptions.hidden) openCountryOptions(countryNameInput.value);
    const nextIndex = activeCountryOptionIndex === -1
      ? event.key === "ArrowDown" ? 0 : filteredCountryOptions.length - 1
      : activeCountryOptionIndex + (event.key === "ArrowDown" ? 1 : -1);
    setActiveCountryOption(nextIndex);
  } else if (event.key === "Enter" && !countryOptions.hidden && activeCountryOptionIndex !== -1) {
    event.preventDefault();
    chooseCountryOption(filteredCountryOptions[activeCountryOptionIndex]);
  } else if (event.key === "Escape" && !countryOptions.hidden) {
    event.preventDefault();
    event.stopPropagation();
    closeCountryOptions();
  } else if (event.key === "Tab") {
    closeCountryOptions();
  }
});
countryPickerToggle.addEventListener("click", () => {
  if (countryOptions.hidden) openCountryOptions();
  else closeCountryOptions();
});
countryOptions.addEventListener("click", (event) => {
  const option = event.target.closest("[data-country-option]");
  if (option) chooseCountryOption(option.dataset.countryOption);
});
document.addEventListener("pointerdown", (event) => {
  if (!countryOptions.hidden && !countryPicker.contains(event.target)) closeCountryOptions();
});
Object.values(recommendationFields).forEach(({ input }) => {
  input.addEventListener("input", () => { dialogError.textContent = ""; });
});
document.querySelector("#is-latest-country").addEventListener("change", updateCountryDialogSubmit);

document.querySelector("#country-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = normalizeCountryName(countryNameInput.value);
  if (!name) {
    dialogError.textContent = "Choose a country from the list so your map stays accurate.";
    countryNameInput.focus();
    return;
  }
  const isWishlist = addMode === "wishlist";
  const isLatestCountry = !isWishlist && document.querySelector("#is-latest-country").checked;
  const shouldMarkLatest = !isWishlist && (isLatestCountry || !visited.some((country) => country.isLatest));
  const recommendationValues = readRecommendationFields();
  const hasRecommendation = Object.values(recommendationValues).some(Boolean);
  const target = isWishlist ? wishlist : visited;
  const existingCountry = target.find((country) => country.name.toLowerCase() === name.toLowerCase());
  const isUpdatingExistingVisit = Boolean(existingCountry && !isWishlist);
  const markExistingAsLatest = isUpdatingExistingVisit && isLatestCountry;
  if (!isWishlist && !hasRecommendation && !(isUpdatingExistingVisit && isLatestCountry)) {
    dialogError.textContent = "Add at least one travel recommendation before saving this country.";
    Object.values(recommendationFields)[0].input.focus();
    return;
  }
  if (existingCountry && !isUpdatingExistingVisit) {
    dialogError.textContent = "That place is already on your wishlist.";
    countryNameInput.focus();
    return;
  }
  const form = event.currentTarget;
  setFormBusy(form, true);
  try {
    let createdAt = new Date().toISOString();
    let entryId;
    const recommendationColumns = Object.fromEntries(Object.entries(recommendationFields)
      .map(([key, field]) => [field.databaseColumn, isWishlist ? "" : recommendationValues[key]]));
    if (!isDemoMode) {
      if (isUpdatingExistingVisit) {
        if (!existingCountry.id) throw new Error("The visited country is missing its travel entry ID.");
        const changes = { ...recommendationColumns };
        if (isLatestCountry) changes.is_latest = true;
        const { error } = await supabaseClient.from("travel_entries")
          .update(changes).eq("user_id", currentUser.id).eq("id", existingCountry.id)
          .select("id").single();
        if (error) throw error;
      } else {
        const { data, error } = await supabaseClient.from("travel_entries")
          .insert({
            user_id: currentUser.id,
            country: name,
            status: isWishlist ? "wishlist" : "visited",
            is_latest: shouldMarkLatest,
            ...recommendationColumns
          })
          .select("id, user_id, country, status, created_at, is_latest").single();
        if (error) throw error;
        createdAt = data.created_at;
        entryId = data.id;
      }
    }
    if (isWishlist) wishlist.unshift({ name, note: "A place to explore" });
    else if (isUpdatingExistingVisit) {
      Object.entries(recommendationFields).forEach(([key, field]) => {
        existingCountry[field.countryProperty] = recommendationValues[key];
      });
      if (isLatestCountry) {
        visited.forEach((country) => {
          country.isLatest = country === existingCountry;
        });
      }
    }
    else {
      if (shouldMarkLatest) visited.forEach((country) => { country.isLatest = false; });
      visited.unshift({
        id: entryId,
        name,
        visited: new Date(createdAt).toLocaleDateString(undefined, { month: "short", year: "numeric" }).toUpperCase(),
        addedAt: Date.parse(createdAt),
        isLatest: shouldMarkLatest,
        ...Object.fromEntries(Object.entries(recommendationFields)
          .map(([key, field]) => [field.countryProperty, recommendationValues[key]]))
      });
    }
    syncOwnTravelData();
    if (isDemoMode) saveLocalDemoState();
    countryDialog.close();
    renderCountries();
    renderWishlist();
    renderTravelers(destinationInput.value);
    renderExplorerTravelers();
    showToast(isWishlist
      ? `${name} saved to your wishlist.`
      : isUpdatingExistingVisit
        ? markExistingAsLatest ? `${name} tips updated and set as latest.` : `${name} travel tips updated.`
        : `${name} added to your map.`);
  } catch (error) {
    reportActionError(error, "Could not save that place. Please try again.");
  } finally {
    setFormBusy(form, false);
  }
});

async function removeTravelEntry(name, status) {
  try {
    if (!isDemoMode) {
      const countryNames = [name, ...Object.entries(mapNameAliases)
        .filter(([, canonicalName]) => canonicalName === name)
        .map(([alias]) => alias)];
      const { error } = await supabaseClient.from("travel_entries")
        .delete().eq("user_id", currentUser.id).in("country", countryNames).eq("status", status);
      if (error) throw error;
    }
    if (status === "visited") visited = visited.filter((country) => country.name !== name);
    else wishlist = wishlist.filter((place) => place.name !== name);
    syncOwnTravelData();
    if (isDemoMode) saveLocalDemoState();
    renderCountries();
    renderWishlist();
    renderTravelers(destinationInput.value);
    renderExplorerTravelers();
    showToast(`${name} removed from your ${status === "visited" ? "map" : "wishlist"}.`);
  } catch (error) {
    reportActionError(error, `Could not remove ${name}. Please try again.`);
  }
}

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => document.querySelector(`#${button.dataset.closeDialog}`).close());
});
document.querySelector("#edit-country-recommendations-button").addEventListener("click", (event) => {
  const countryName = event.currentTarget.dataset.editCountryRecommendations;
  countryRecommendationsDialog.close();
  openCountryRecommendationEditor(countryName);
});
document.querySelector("#clear-search").addEventListener("click", () => {
  destinationInput.value = "";
  globalSearch.value = "";
  renderTravelers("");
});
document.querySelectorAll("[data-explorer-mode]").forEach((button) => {
  button.addEventListener("click", () => updateExplorerMode(button.dataset.explorerMode));
});
explorerCountrySelect.addEventListener("change", () => updateExplorerCountry(explorerCountrySelect.value));
destinationInput.addEventListener("input", () => {
  globalSearch.value = destinationInput.value;
  renderTravelers(destinationInput.value);
});
globalSearch.addEventListener("input", () => {
  destinationInput.value = globalSearch.value;
  renderTravelers(globalSearch.value);
});
destinationInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && destinationInput.value.trim()) {
    event.preventDefault();
    renderTravelers(destinationInput.value);
  }
});
globalSearch.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && globalSearch.value.trim()) {
    event.preventDefault();
    document.querySelector("#destination-panel").scrollIntoView({ behavior: "smooth", block: "center" });
  }
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    globalSearch.focus();
  }
});

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  const removeCountry = target.closest("[data-remove-country]");
  const viewCountryRecommendations = target.closest("[data-view-country-recommendations]");
  const removeWishlist = target.closest("[data-remove-wishlist]");
  const mapMarker = target.closest("[data-map-country]");
  const explorerMarker = target.closest("[data-explorer-country]");
  const viewButton = target.closest("[data-view]");
  const profileCard = target.closest("[data-profile-id]");
  if (explorerMarker) updateExplorerCountry(explorerMarker.dataset.explorerCountry);
  if (mapMarker) {
    const country = visited.find((item) => item.name === mapMarker.dataset.mapCountry);
    const city = (flagByCountry[mapMarker.dataset.mapCountry] || {}).city;
    showToast(country
      ? city ? `${country.name} — ${city}` : `${country.name} — you’ve been here`
      : `${mapMarker.dataset.mapCountry} isn’t on your map yet.`);
  }
  if (profileCard) openTravelerProfile(profileCard.dataset.profileId);
  if (viewCountryRecommendations) openCountryRecommendationDetails(viewCountryRecommendations.dataset.viewCountryRecommendations);
  if (removeCountry) {
    void removeTravelEntry(removeCountry.dataset.removeCountry, "visited");
  }
  if (removeWishlist) {
    void removeTravelEntry(removeWishlist.dataset.removeWishlist, "wishlist");
  }
  if (viewButton) showView(viewButton.dataset.view);
});

document.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-map-country], [data-explorer-country]")) {
    event.preventDefault();
    event.target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  }
});

document.querySelector("#logout-button").addEventListener("click", async () => {
  if (isDemoMode) {
    clearAccount();
    return;
  }
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
  } catch (error) {
    reportActionError(error, "Could not sign out. Please try again.");
  }
});

document.querySelector("#local-demo-button").addEventListener("click", startLocalDemo);

if (localDemoHost) {
  document.querySelector("#local-demo-panel").hidden = false;
  document.querySelector("#auth-config-warning").hidden = true;
  document.querySelector(".auth-tabs").hidden = true;
  document.querySelector("#signin-form").hidden = true;
  document.querySelector("#signup-form").hidden = true;
  document.querySelector("#auth-description").textContent = "Preview the site with sample data. No email or Supabase connection is needed.";
} else if (!supabaseReady) {
  document.querySelector("#auth-config-warning").hidden = false;
  document.querySelectorAll(".auth-form input, .auth-form button, .auth-tab").forEach((control) => {
    control.disabled = true;
  });
} else {
  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_OUT") {
      clearAccount();
    } else if (session?.user) {
      window.setTimeout(() => {
        loadAccount(session.user).catch((error) => {
          console.error("Could not load account data", error);
          setAuthMessage("Could not load your profile. Check the Supabase setup and database policies, then try again.", true);
          authScreen.hidden = false;
          appShell.hidden = true;
        });
      }, 0);
    }
  });
}

setupExplorerMap();
renderCountries();
renderWishlist();
renderTravelers();
renderExplorerTravelers();
updateExplorerMode("personal");
