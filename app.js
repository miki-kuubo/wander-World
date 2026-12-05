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
  location: "San Francisco, CA",
  bio: "Collecting small moments and good food around the world.",
  avatar_url: null,
  is_public: true
};
const localDemoTravelers = [
  { id: "demo-alex", username: "alexrivera", display_name: "Alex Rivera", location: "Brooklyn, NY", bio: "Tokyo, Kyoto & Osaka · 2025", is_public: true, countries: ["Japan"] },
  { id: "demo-nina", username: "ninaokafor", display_name: "Nina Okafor", location: "London, UK", bio: "Solo in Japan for 3 weeks", is_public: true, countries: ["Japan"] },
  { id: "demo-leo", username: "leopark", display_name: "Leo Park", location: "Seattle, WA", bio: "12 days eating my way around", is_public: true, countries: ["Japan", "Thailand"] },
  { id: "demo-sofia", username: "sofiamendes", display_name: "Sofia Mendes", location: "Lisbon, Portugal", bio: "A local's guide to the good stuff", is_public: true, countries: ["Portugal", "Spain"] },
  { id: "demo-jamie", username: "jamiechen", display_name: "Jamie Chen", location: "Melbourne, Australia", bio: "Road-tripped the whole coastline", is_public: true, countries: ["Australia"] },
  { id: "demo-priya", username: "priyashah", display_name: "Priya Shah", location: "Toronto, Canada", bio: "Temples, trains & street food", is_public: true, countries: ["Thailand", "Vietnam"] },
  { id: "demo-mateo", username: "mateosilva", display_name: "Mateo Silva", location: "Mexico City, Mexico", bio: "Slow travel, all over Mexico", is_public: true, countries: ["Mexico"] }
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

const destinationCountries = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
  "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belgium", "Belize", "Bhutan", "Bolivia", "Botswana", "Brazil", "Bulgaria",
  "Cambodia", "Cameroon", "Canada", "Chile", "China", "Colombia", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic",
  "Denmark", "Dominican Republic", "Ecuador", "Egypt", "Estonia", "Ethiopia", "Finland", "France", "Georgia", "Germany", "Ghana",
  "Greece", "Guatemala", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan",
  "Jordan", "Kazakhstan", "Kenya", "Laos", "Latvia", "Lebanon", "Lithuania", "Luxembourg", "Madagascar", "Malaysia", "Maldives",
  "Malta", "Mexico", "Monaco", "Mongolia", "Montenegro", "Morocco", "Myanmar", "Nepal", "Netherlands", "New Zealand", "Nicaragua",
  "Nigeria", "North Macedonia", "Norway", "Oman", "Pakistan", "Panama", "Peru", "Philippines", "Poland", "Portugal", "Qatar",
  "Romania", "Russia", "Rwanda", "Saudi Arabia", "Senegal", "Serbia", "Singapore", "Slovakia", "Slovenia", "South Africa",
  "South Korea", "Spain", "Sri Lanka", "Sweden", "Switzerland", "Taiwan", "Tanzania", "Thailand", "Tunisia", "Turkey", "Uganda",
  "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vatican City", "Venezuela",
  "Vietnam", "Zambia", "Zimbabwe"
];

const mapNameAliases = {
  "United States of America": "United States",
  "The Bahamas": "Bahamas",
  "Republic of Serbia": "Serbia",
  "United Republic of Tanzania": "Tanzania",
  Vatican: "Vatican City",
  Czechia: "Czech Republic"
};
const selectableCountries = [...new Set([
  ...destinationCountries,
  ...WORLD_MAP_PATHS.map((country) => mapNameAliases[country.name] || country.name)
])].sort((a, b) => a.localeCompare(b));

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
let toastTimer;
let loadingUserId = "";

const countryList = document.querySelector("#country-list");
const wishlistList = document.querySelector("#wishlist-list");
const countryDialog = document.querySelector("#country-dialog");
const countryNameInput = document.querySelector("#country-name");
const dialogError = document.querySelector("#dialog-error");
const destinationInput = document.querySelector("#destination-input");
const globalSearch = document.querySelector("#destination-search");
const travelerList = document.querySelector("#traveler-list");
const explorerCountrySelect = document.querySelector("#explorer-country");
const authScreen = document.querySelector("#auth-screen");
const appShell = document.querySelector("#app-shell");
const profileDialog = document.querySelector("#profile-dialog");
const travelerDialog = document.querySelector("#traveler-dialog");

document.querySelector("#country-options").innerHTML = selectableCountries
  .map((name) => `<option value="${escapeHtml(name)}"></option>`).join("");
explorerCountrySelect.insertAdjacentHTML("beforeend", selectableCountries
  .map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join(""));

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function renderCountries() {
  const recent = [...visited].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)).slice(0, 9);
  countryList.innerHTML = recent.length
    ? recent.map((country) => {
      const meta = flagByCountry[country.name] || { flag: "🏳", continent: "Somewhere", city: "A new adventure" };
      return `<div class="country-chip">
        <span class="country-flag">${meta.flag}</span>
        <div><strong>${escapeHtml(country.name)}</strong><span>${escapeHtml(country.visited || "JUST ADDED")}</span></div>
        <button class="country-remove" data-remove-country="${escapeHtml(country.name)}" aria-label="Remove ${escapeHtml(country.name)} from visited countries">×</button>
      </div>`;
    }).join("")
    : '<p class="empty-state">Your next adventure goes here. Add a country to get started.</p>';
  const continents = new Set(visited.map((country) => (flagByCountry[country.name] || {}).continent).filter(Boolean));
  document.querySelector("#country-total").textContent = visited.length;
  document.querySelector("#continent-total").textContent = continents.size;
  document.querySelectorAll(".continent-dots i").forEach((dot, index) => {
    dot.classList.toggle("explored", index < continents.size);
  });
  document.querySelector("#nav-country-count").textContent = visited.length;
  document.querySelector(".text-button[data-view='my-map']").textContent = `All ${visited.length} countries  →`;
  document.querySelector(".map-caption strong").textContent = `${visited.length} countries`;
  renderMaps();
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
    const classNames = ["country-shape"];
    if (hasBeenVisited) classNames.push(isCommunity ? "community-country" : "visited-country");
    if (selected) classNames.push("selected-country");
    const description = isCommunity
      ? `${countryName}: ${visitorCount} traveler${visitorCount === 1 ? "" : "s"}`
      : visitedNames.has(countryName) ? `${countryName}: visited` : `${countryName}: not yet visited`;
    return `<path class="${classNames.join(" ")}" ${countryAttribute}="${escapeHtml(countryName)}" tabindex="0" role="button" aria-label="${escapeHtml(description)}" d="${path}"><title>${escapeHtml(description)}</title></path>`;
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
  if (!explorerCountry) {
    title.textContent = "Choose a country to get started";
    count.textContent = "";
    list.innerHTML = '<p class="empty-state">Pick a country above or select a map pin.</p>';
    return;
  }

  const matchingTravelers = visibleProfiles().filter((traveler) => traveler.countries.includes(explorerCountry));
  title.textContent = `Travelers who’ve been to ${explorerCountry}`;
  count.textContent = `${matchingTravelers.length} ${matchingTravelers.length === 1 ? "traveler" : "travelers"}`;
  list.innerHTML = matchingTravelers.length
    ? matchingTravelers.map(profileCardMarkup).join("")
    : `<p class="empty-state">No traveler profiles list ${escapeHtml(explorerCountry)} yet. Try another country.</p>`;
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
    : `${visited.length} countries visited`;
  document.querySelector("#explorer-mode-caption").textContent = isCommunity
    ? "Places shared by public profiles"
    : "Just your visited countries";
  document.querySelector("#explorer-map-legend").innerHTML = isCommunity
    ? '<span><i class="legend-community"></i> Public traveler visits</span>'
    : '<span><i class="legend-visited"></i> Countries you’ve visited</span>';
  document.querySelector("#community-data-note").hidden = !isCommunity;
  renderMaps();
}

function renderWishlist() {
  wishlistList.innerHTML = wishlist.length
    ? wishlist.slice(0, 4).map((place) => {
      const meta = flagByCountry[place.name] || { flag: "✈" };
      return `<div class="wishlist-item"><span>${meta.flag}</span><div><strong>${escapeHtml(place.name)}</strong><small>${escapeHtml(place.note || "A place to explore")}</small></div><button class="wishlist-remove" data-remove-wishlist="${escapeHtml(place.name)}" aria-label="Remove ${escapeHtml(place.name)} from wishlist">×</button></div>`;
    }).join("")
    : '<p class="empty-state">No dream destinations yet. Add one for later.</p>';
  document.querySelector("#wishlist-total").textContent = wishlist.length;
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
  document.querySelector("#dialog-title").textContent = isWishlist ? "Where do you dream of going?" : "Where have you been?";
  document.querySelector("#dialog-description").textContent = isWishlist
    ? "Save a place for later. You can always add it to your map when you get there."
    : "Add a country to your travel story. Your map will update as you go.";
  document.querySelector("#dialog-submit").innerHTML = isWishlist ? 'Add to my wishlist <span>→</span>' : 'Add to my map <span>→</span>';
  countryNameInput.value = "";
  dialogError.textContent = "";
  countryDialog.showModal();
  countryNameInput.focus();
}

function normalizeCountryName(value) {
  const normalized = value.trim().toLowerCase();
  return selectableCountries.find((country) => country.toLowerCase() === normalized) || null;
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
  return `<button class="traveler-row" type="button" data-profile-id="${escapeHtml(profile.id)}">
    ${profileAvatarMarkup(profile)}
    <span class="traveler-info"><strong>${escapeHtml(profile.display_name)}</strong><span>${escapeHtml(profile.bio || `@${profile.username}`)}</span></span>
    <span class="traveler-location">${escapeHtml(profile.location || "")}</span>
  </button>`;
}

function renderProfileHeader() {
  const name = currentProfile.display_name || currentProfile.username;
  document.querySelector("#sidebar-name").textContent = name;
  document.querySelector("#sidebar-location").textContent = currentProfile.location || `@${currentProfile.username}`;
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
        name: normalizeCountryName(item.name),
        visited: typeof item.visited === "string" ? item.visited.slice(0, 40) : "JUST ADDED",
        addedAt: Number.isFinite(item.addedAt) ? item.addedAt : Date.now()
      }))
    : localDemoVisited.map((item) => ({ ...item }));
  wishlist = Array.isArray(saved && saved.wishlist)
    ? saved.wishlist.filter((item) => item && typeof item.name === "string" && normalizeCountryName(item.name))
      .map((item) => ({
        name: normalizeCountryName(item.name),
        note: typeof item.note === "string" ? item.note.slice(0, 120) : "A place to explore"
      }))
    : localDemoWishlist.map((item) => ({ ...item }));
  profiles = [
    { ...currentProfile, countries: visited.map((country) => country.name) },
    ...localDemoTravelers.map((profile) => ({ ...profile, countries: [...profile.countries] }))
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
      .select("id, username, display_name, location, bio, avatar_url, is_public")
      .eq("id", user.id)
      .single();
    if (profileError) throw profileError;
    currentProfile = profile;
    const { data: travelEntries, error: travelError } = await supabaseClient
      .from("travel_entries")
      .select("id, user_id, country, status, created_at");
    if (travelError) throw travelError;

    profiles = [];
    profiles.push({
      ...profile,
      countries: []
    });
    const { data: publicProfiles, error: profilesError } = await supabaseClient
      .from("profiles")
      .select("id, username, display_name, location, bio, avatar_url, is_public")
      .eq("is_public", true);
    if (profilesError) throw profilesError;
    (publicProfiles || []).forEach((item) => {
      if (!profiles.some((profileItem) => profileItem.id === item.id)) {
        profiles.push({ ...item, countries: [] });
      }
    });
    (travelEntries || []).forEach((entry) => {
      const owner = profiles.find((item) => item.id === entry.user_id);
      if (!owner) return;
      if (entry.status === "visited") owner.countries.push(entry.country);
    });
    const ownEntries = (travelEntries || []).filter((entry) => entry.user_id === user.id);
    visited = ownEntries.filter((entry) => entry.status === "visited").map((entry) => ({
      name: entry.country,
      visited: new Date(entry.created_at).toLocaleDateString(undefined, { month: "short", year: "numeric" }).toUpperCase(),
      addedAt: Date.parse(entry.created_at)
    }));
    wishlist = ownEntries.filter((entry) => entry.status === "wishlist").map((entry) => ({
      name: entry.country,
      note: "A place to explore"
    }));
    profiles.forEach((item) => {
      item.countries = [...new Set(item.countries)];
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
      const flag = (flagByCountry[country] || {}).flag || "🌍";
      return `<li>${flag} ${escapeHtml(country)}</li>`;
    }).join("")}</ul>`
    : '<p class="empty-state">No visited countries shared yet.</p>';
  document.querySelector("#traveler-profile-content").innerHTML = `
    <div class="traveler-profile-header">
      ${profileAvatarMarkup(profile, "profile-large-avatar")}
      <p class="eyebrow">TRAVELER PROFILE</p>
      <h2>${escapeHtml(profile.display_name)}</h2>
      <p class="profile-username">@${escapeHtml(profile.username)}</p>
      ${profile.location ? `<p class="profile-location">${escapeHtml(profile.location)}</p>` : ""}
      ${profile.bio ? `<p class="profile-bio">${escapeHtml(profile.bio)}</p>` : ""}
    </div>
    <h3 class="profile-section-title">${profile.countries.length} countries visited</h3>
    ${places}`;
  travelerDialog.showModal();
}

function showView(view) {
  const labels = { overview: "Overview", "my-map": "My map", explorer: "Explorer", wishlist: "Wishlist", profile: "Profile" };
  document.querySelectorAll(".nav-link[data-view]").forEach((link) => link.classList.toggle("active", link.dataset.view === view));
  document.querySelector("#breadcrumb-current").textContent = labels[view];
  const isExplorer = view === "explorer";
  document.querySelector("#dashboard-view").hidden = isExplorer;
  document.querySelector("#explorer-view").hidden = !isExplorer;
  const showCountries = view === "my-map";
  const showWishlist = view === "wishlist";
  const detailsLayout = document.querySelector("#details-layout");
  detailsLayout.hidden = !showCountries && !showWishlist;
  detailsLayout.classList.toggle("single-panel", showCountries || showWishlist);
  document.querySelector("#countries-detail").hidden = !showCountries;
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
    document.querySelector("#map-panel").scrollIntoView({ behavior: "smooth", block: "center" });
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
        .select("id, username, display_name, location, bio, avatar_url, is_public").single();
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

document.querySelector("#country-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = normalizeCountryName(countryNameInput.value);
  if (!name) {
    dialogError.textContent = "Choose a country from the list so your map stays accurate.";
    countryNameInput.focus();
    return;
  }
  const isWishlist = addMode === "wishlist";
  const target = isWishlist ? wishlist : visited;
  if (target.some((country) => country.name.toLowerCase() === name.toLowerCase())) {
    dialogError.textContent = isWishlist ? "That place is already on your wishlist." : "That country is already on your map.";
    countryNameInput.focus();
    return;
  }
  const form = event.currentTarget;
  setFormBusy(form, true);
  try {
    let createdAt = new Date().toISOString();
    if (!isDemoMode) {
      const { data, error } = await supabaseClient.from("travel_entries")
        .insert({ user_id: currentUser.id, country: name, status: isWishlist ? "wishlist" : "visited" })
        .select("id, user_id, country, status, created_at").single();
      if (error) throw error;
      createdAt = data.created_at;
    }
    if (isWishlist) wishlist.unshift({ name, note: "A place to explore" });
    else visited.unshift({
      name,
      visited: new Date(createdAt).toLocaleDateString(undefined, { month: "short", year: "numeric" }).toUpperCase(),
      addedAt: Date.parse(createdAt)
    });
    syncOwnTravelData();
    if (isDemoMode) saveLocalDemoState();
    countryDialog.close();
    renderCountries();
    renderWishlist();
    renderTravelers(destinationInput.value);
    renderExplorerTravelers();
    showToast(isWishlist ? `${name} saved to your wishlist.` : `${name} added to your map.`);
  } catch (error) {
    reportActionError(error, "Could not save that place. Please try again.");
  } finally {
    setFormBusy(form, false);
  }
});

async function removeTravelEntry(name, status) {
  try {
    if (!isDemoMode) {
      const { error } = await supabaseClient.from("travel_entries")
        .delete().eq("user_id", currentUser.id).eq("country", name).eq("status", status);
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
      ? city ? `${country.name} — ${city}` : `${country.name} — visited`
      : `${mapMarker.dataset.mapCountry} isn’t on your map yet.`);
  }
  if (profileCard) openTravelerProfile(profileCard.dataset.profileId);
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

document.querySelector("#invite-button").addEventListener("click", async () => {
  if (isDemoMode) {
    showToast("Local demo links only work on this device. Deploy the site to invite people.");
    return;
  }
  if (navigator.share) {
    try { await navigator.share({ title: "Join me on Lightspeeders", text: "Let's share travel tips and favorite places.", url: window.location.href }); }
    catch (error) { if (error.name !== "AbortError") showToast("Couldn’t open sharing on this device."); }
  } else if (navigator.clipboard) {
    try { await navigator.clipboard.writeText(window.location.href); showToast("Invite link copied to clipboard."); }
    catch { showToast("Copy this page link to invite a friend."); }
  } else showToast("Copy this page link to invite a friend.");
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
