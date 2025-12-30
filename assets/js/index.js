// WRITE YOUR JS CODE HERE
let API_KEY = "8X6mmWf1ex4x1scnZieWOSegUI0NgeYZPkfbaySn";
let BASE_URL = "https://api.nasa.gov/planetary/apod";

let img = document.getElementById("apod-image");
let title = document.getElementById("apod-title");
let explanation = document.getElementById("apod-explanation");
let dateText = document.getElementById("apod-date");
let dateDetail = document.getElementById("apod-date-detail");
let dateInfo = document.getElementById("apod-date-info");
let mediaType = document.getElementById("apod-media-type");
let copyright = document.getElementById("apod-copyright");
let loading = document.getElementById("apod-loading");
let imageError = document.getElementById("image-error");

let dateInput = document.getElementById("apod-date-input");
let loadBtn = document.getElementById("load-date-btn");
let todayBtn = document.getElementById("today-apod-btn");
let viewBtn = document.getElementById("view-full-btn");

let savedDate = localStorage.getItem("apod-selected-date");
let today = new Date().toISOString().split("T")[0];

let todayInSpace = document.getElementById("today-in-space");
let launches = document.getElementById("launches");
let planets = document.getElementById("planets");

let navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    todayInSpace.classList.add("hidden");
    launches.classList.add("hidden");
    planets.classList.add("hidden");
    navLinks.forEach((item) => {
      item.classList.remove("bg-blue-500/10", "text-blue-400");
    });

    let sectionId = this.dataset.section;
    document.getElementById(sectionId).classList.remove("hidden");

    navLinks.forEach((item) => {
      item.classList.remove(
        "bg-blue-500/10",
        "text-blue-400",
        "text-slate-300"
      );
    });

    this.classList.add("bg-blue-500/10", "text-blue-400");
  });
});

dateInput.value = today;
dateInput.max = today;
document.getElementById("selected-date-text").innerText = formatDate(today);

getAPOD(today);

function formatDate(dateStr) {
  let date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

dateInput.addEventListener("change", function () {
  let selectedDate = dateInput.value;
  document.getElementById("selected-date-text").innerText =
    formatDate(selectedDate);
});

loadBtn.addEventListener("click", function () {
  let selectedDate = dateInput.value;

  localStorage.setItem("apod-selected-date", selectedDate);
  getAPOD(selectedDate);
});

document
  .getElementById("today-apod-btn")
  .addEventListener("click", function () {
    dateInput.value = today;
    document.getElementById("selected-date-text").innerText = formatDate(today);

    getAPOD(today);
  });

// Fetch APOD
async function getAPOD(date = "") {
  try {
    loading.classList.remove("hidden");
    imageError.classList.add("hidden");
    img.style.display = "none";

    let url = `${BASE_URL}?api_key=${API_KEY}`;
    if (date) url += `&date=${date}`;

    let response = await fetch(url);
    let data = await response.json();

    title.innerText = data.title;
    explanation.innerText = data.explanation;
    dateText.innerText = `Astronomy Picture of the Day - ${data.date}`;
    dateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
    dateInfo.innerText = data.date;
    mediaType.innerText = data.media_type === "image" ? "Image" : "Video";
    copyright.innerText = data.copyright ? `© ${data.copyright}` : "© NASA";

    img.src = data.url;
    img.alt = data.title;

    img.onload = function () {
      let parent = viewBtn.parentElement.parentElement;
      parent.classList.add("group-hover:opacity-100");
      loading.classList.add("hidden");
      imageError.classList.add("hidden");
      img.style.display = "block";
      viewBtn.classList.add("hover:bg-white/20");
      viewBtn.classList.remove("hidden");
    };

    img.onerror = function () {
      let parent = viewBtn.parentElement.parentElement;
      parent.classList.remove("group-hover:opacity-100");
      loading.classList.add("hidden");
      img.classList.add("hidden");
      imageError.classList.remove("hidden");
      img.style.display = "none";
      viewBtn.classList.add("hidden");
    };
  } catch (error) {
    console.log("Error loading APOD", error);
    loading.classList.add("hidden");
    img.style.display = "block";
    viewBtn.classList.remove("hover:bg-white/20");
  }
}

viewBtn.addEventListener("click", function () {
  window.open(img.src, "_blank");
});


async function getUpcomingLaunches() {
  try {
    let res = await fetch(
      "https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
    );
    let data = await res.json();

    let grid = document.getElementById("launches-grid");
    grid.innerHTML = ""; 

    data.results.forEach((launch) => {
     
      let launchDate = new Date(launch.net);
      let today = new Date();
      let diff = (launchDate - today) / (1000 * 60 * 60 * 24);
      let daysLeft = Math.ceil(diff);

      
      let status = launch.status.abbrev;

     
      let location = launch.pad?.location?.name || "Unknown location";

     
      let rocketName = launch.rocket?.configuration?.name || "Unknown Rocket";

      
      let card = `
    <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
                <img 
    src="${
      launch.image?.image_url ||
      "https://via.placeholder.com/400x200?text=No+Image"
    }" 
    alt="${launch.name}" 
    class="w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-110"
    />
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-blue-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${status}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${launch.name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${launch.launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launchDate.toDateString()}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launchDate.toLocaleTimeString(
                      [],
                      { hour: "2-digit", minute: "2-digit" }
                    )} UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${rocketName}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1"
                      >${location}</span
                    >
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
      `;

      grid.innerHTML += card;
    });
  } catch (error) {
    console.error("Error loading launches:", error);
  }
}
getUpcomingLaunches();



let launchesList = [];

function isSameUTCDate(d1, d2) {
  return (
    d1.getUTCFullYear() === d2.getUTCFullYear() &&
    d1.getUTCMonth() === d2.getUTCMonth() &&
    d1.getUTCDate() === d2.getUTCDate()
  );
}


async function getTodayLaunch() {
  const container = document.getElementById("featured-launch");
  if (!container) return;

  try {
    const res = await fetch(
      "https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
    );
    const data = await res.json();

    if (!data.results || data.results.length === 0) {
      container.innerHTML =
        "<p class='text-slate-400'>لا توجد إطلاقات قادمة 🚀</p>";
      return;
    }

    const todayUTC = new Date();

    const todayLaunches = data.results.filter(launch => {
      const launchDate = new Date(launch.net);
      return isSameUTCDate(launchDate, todayUTC);
    });

    if (todayLaunches.length === 0) {
      container.innerHTML =
        "<p class='text-slate-400'>لا يوجد أي إطلاق اليوم 😔</p>";
      return;
    }

    const launch = todayLaunches[0];
    const launchDate = new Date(launch.net);

    let imageSrc = "https://via.placeholder.com/800x500?text=No+Image";
    if (launch.image) {
      if (typeof launch.image === "string") imageSrc = launch.image;
      else if (typeof launch.image === "object" && launch.image.image_url)
        imageSrc = launch.image.image_url;
    }

    const launchDateText = launchDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
    const launchTimeText = launchDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    });

    container.innerHTML = `
      <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
        <div class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
          <div class="flex flex-col justify-between">
            <div>
              <span class="inline-flex items-center gap-2 px-4 py-1.5 mb-4 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold">🚀 Today Launch</span>
              <h3 class="text-3xl font-bold mb-4">${launch.name}</h3>
              <div class="flex flex-col gap-2 text-slate-400 mb-6">
                <span>🏢 ${launch.launch_service_provider?.name || "Unknown"}</span>
                <span>🧨 ${launch.rocket?.configuration?.name || "Unknown Rocket"}</span>
              </div>
              <div class="grid grid-cols-2 gap-4 mb-6">
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400">Launch Date</p>
                  <p class="font-semibold">${launchDateText}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400">Launch Time (UTC)</p>
                  <p class="font-semibold">${launchTimeText}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400">Location</p>
                  <p class="font-semibold text-sm">${launch.pad?.location?.name || "Unknown"}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400">Country</p>
                  <p class="font-semibold">${launch.pad?.location?.country_code || "-"}</p>
                </div>
              </div>
              <p class="text-slate-300 leading-relaxed">${launch.mission?.description || "لا توجد تفاصيل عن المهمة"}</p>
            </div>
          </div>
          <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
            <img src="${imageSrc}" alt="${launch.name}" class="w-full h-full object-cover rounded-2xl"/>
            <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    console.error(error);
    container.innerHTML =
      "<p class='text-red-500'>فشل تحميل إطلاق اليوم ❌</p>";
  }
}


async function getLaunches() {
  const container = document.getElementById("launches-parent");
  if (!container) return;

  try {
    const res = await fetch("https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10");
    const data = await res.json();
    if (!data.results || data.results.length === 0) {
      container.innerHTML = "<p class='text-slate-400'>لا توجد إطلاقات قادمة 🚀</p>";
      return;
    }

    launchesList = data.results;

    let cartona = `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">`;
    launchesList.forEach(l => {
      let imageSrc = "https://via.placeholder.com/800x500?text=No+Image";
      if (l.image) {
        if (typeof l.image === "string") imageSrc = l.image;
        else if (typeof l.image === "object" && l.image.image_url) imageSrc = l.image.image_url;
      }

      let statusColor = l.status.abbrev === "Go" ? "bg-green-500/90" : "bg-yellow-500/90";

      cartona += `
        <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
          <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
            <img src="${imageSrc}" class="w-full h-full object-cover">
            <div class="absolute top-3 right-3"><span class="px-3 py-1 ${statusColor} text-white backdrop-blur-sm rounded-full text-xs font-semibold">${l.status.abbrev}</span></div>
          </div>
          <div class="p-5">
            <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">${l.name}</h4>
            <p class="text-sm text-slate-400 mb-4"><i class="fas fa-building mr-2"></i>${l.launch_service_provider?.name || "Unknown"}</p>
            <div class="space-y-2 text-sm text-slate-300">
              <p><i class="fas fa-calendar mr-2 text-slate-500"></i>${new Date(l.net).toLocaleDateString()}</p>
              <p><i class="fas fa-rocket mr-2 text-slate-500"></i>${l.rocket?.configuration?.full_name || "Unknown"}</p>
            </div>
          </div>
        </div>
      `;
    });
    cartona += `</div>`;
    container.innerHTML = cartona;
  } catch (error) {
    console.error(error);
    container.innerHTML = "<p class='text-red-500'>فشل تحميل الإطلاقات القادمة ❌</p>";
  }
}


getTodayLaunch();
getLaunches();



let planetsData = {};

async function fetchPlanets() {
  try {
    const res = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets"
    );
    const data = await res.json();
    if (!data.bodies) return;

    data.bodies.forEach((body) => {
      if (body.isPlanet) {
        planetsData[body.id] = body;
      }
    });
    const earth = Object.values(planetsData).find(p => p.englishName === "Earth");
    if (earth) planetShow(earth.id);
    initPlanetCards();
  } catch (error) {
    console.error("Error fetching planets data:", error);
  }
}


function initPlanetCards() {
  const planetCards = document.querySelectorAll(".planet-card");
  planetCards.forEach((card) => {
    card.addEventListener("click", () => {
      const planetId = card.dataset.planetId; // لازم يكون عند الكارد attribute اسمه data-planet-id
      planetShow(planetId);
    });
  });
}


function planetShow(planetId) {
  const planet = planetsData[planetId];
  if (!planet) return;

  const cartona = `
  <div class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0">
    <div class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6">
      <img id="planet-detail-image" class="w-full h-full object-contain"
        src="${planet.image}" 
        alt="${planet.englishName} planet detailed render"/>
    </div>
    <div class="flex-1">
      <div class="flex items-center justify-between mb-3 md:mb-4">
        <h3 id="planet-detail-name" class="text-2xl md:text-3xl font-space font-bold">
          ${planet.englishName}
        </h3>
        <button class="w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
          <i class="far fa-heart"></i>
        </button>
      </div>
      <p id="planet-detail-description" class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
        ${planet.description || "No description available."}
      </p>
    </div>
  </div>
  <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
    <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
      <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
        <i class="fas fa-ruler text-xs"></i> Semimajor Axis
      </p>
      <p id="planet-distance" class="text-sm md:text-lg font-semibold">
        ${planet.semimajorAxis + " km"}
      </p>
    </div>
    <div class="bg-slate-900/50 rounded-lg p-4">
      <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
        <i class="fas fa-circle"></i> Mean Radius
      </p>
      <p id="planet-radius" class="text-lg font-semibold">
        ${planet.meanRadius + " km"}
      </p>
    </div>
    <div class="bg-slate-900/50 rounded-lg p-4">
      <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
        <i class="fas fa-weight"></i> Mass
      </p>
      <p id="planet-mass" class="text-lg font-semibold">
        ${planet.mass.massValue + " × 10^" + planet.mass.massExponent + " kg"}
      </p>
    </div>
    <div class="bg-slate-900/50 rounded-lg p-4">
      <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
        <i class="fas fa-compress"></i> Density
      </p>
      <p id="planet-density" class="text-lg font-semibold">
        ${planet.density.toFixed(2) + " g/cm³"}
      </p>
    </div>
    <div class="bg-slate-900/50 rounded-lg p-4">
      <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
        <i class="fas fa-sync-alt"></i> Orbital Period
      </p>
      <p id="planet-orbital-period" class="text-lg font-semibold">
        ${planet.sideralOrbit.toFixed(2) + " days"}
      </p>
    </div>
    <div class="bg-slate-900/50 rounded-lg p-4">
      <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
        <i class="fas fa-redo"></i> Rotation Period
      </p>
      <p id="planet-rotation" class="text-lg font-semibold">
        ${planet.sideralRotation.toFixed(2) + " hours"}
      </p>
    </div>
    <div class="bg-slate-900/50 rounded-lg p-4">
      <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
        <i class="fas fa-moon"></i> Moons
      </p>
      <p id="planet-moons" class="text-lg font-semibold">${
        planet.moons ? planet.moons.length : 0
      }</p>
    </div>
    <div class="bg-slate-900/50 rounded-lg p-4">
      <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
        <i class="fas fa-arrows-alt-v"></i> Gravity
      </p>
      <p id="planet-gravity" class="text-lg font-semibold">
        ${planet.gravity + " m/s²"}
      </p>
    </div>
  </div>
  `;

  const planetGrid = document.getElementById("planetGrid");
  document.getElementById("planet-discoverer").textContent =
        planet.discoveredBy || "Known since antiquity";
      document.getElementById("planet-discovery-date").textContent =
        planet.discoveryDate || "Ancient";
      document.getElementById("planet-body-type").textContent = planet.bodyType;
      document.getElementById("planet-volume").textContent = planet.vol
        ? `${planet.vol.volValue} × 10^${planet.vol.volExponent} km³`
        : "N/A";
  planetGrid.innerHTML = cartona;
  

  const factsList = document.getElementById("planet-facts");
  factsList.innerHTML = "";
  const facts = [
      planet.mass ? `Mass: ${planet.mass.massValue} × 10^${planet.mass.massExponent} kg` : null,
      planet.gravity ? `Surface Gravity: ${planet.gravity} m/s²` : null,
      planet.density ? `Density: ${planet.density.toFixed(2)} g/cm³` : null,
      planet.axialTilt ? `Axial Tilt: ${planet.axialTilt}°` : null,
  ].filter(Boolean);

  facts.forEach(fact => {
    const li = document.createElement("li");
    li.className = "flex items-start";
    li.innerHTML = `<i class="fas fa-check text-green-400 mt-1 mr-2"></i><span class="text-slate-300">${fact}</span>`;
    factsList.appendChild(li);
  });


  document.getElementById("planet-perihelion").textContent =
    planet.perihelion ? (planet.perihelion / 1e6).toFixed(1) + "M km" : "N/A";
  document.getElementById("planet-aphelion").textContent =
    planet.aphelion ? (planet.aphelion / 1e6).toFixed(1) + "M km" : "N/A";
  document.getElementById("planet-eccentricity").textContent =
    planet.eccentricity?.toFixed(4) || "N/A";
  document.getElementById("planet-inclination").textContent =
    planet.inclination?.toFixed(2) + "°" || "N/A";
  document.getElementById("planet-axial-tilt").textContent =
    planet.axialTilt?.toFixed(2) + "°" || "N/A";
  document.getElementById("planet-temp").textContent =
    planet.avgTemp ? Math.round(planet.avgTemp - 273) + "°C" : "N/A"; // K to °C
  document.getElementById("planet-escape").textContent =
    planet.escape ? (planet.escape / 1000).toFixed(1) + " km/s" : "N/A";


}

fetchPlanets();



function displayPlanetsComparison(planetsList) {
  const tbody = document.getElementById("planet-comparison-tbody");
  tbody.innerHTML = "";

  planetsList.forEach((p) => {
    if (!p.isPlanet) return; 

    const tr = document.createElement("tr");
    tr.className = "hover:bg-slate-800/30 transition-colors";

    let color = "#888";
    let typeBadge = "";

    switch (p.bodyType?.toLowerCase()) {
      case "terrestrial":
        color = "#3b82f6";
        typeBadge = `<span class="px-2 py-1 rounded text-xs bg-blue-500/50 text-blue-200">Terrestrial</span>`;
        break;
      case "gas giant":
        color = "#facc15";
        typeBadge = `<span class="px-2 py-1 rounded text-xs bg-yellow-500/50 text-yellow-200">Gas Giant</span>`;
        break;
      case "ice giant":
        color = "#06b6d4";
        typeBadge = `<span class="px-2 py-1 rounded text-xs bg-cyan-500/50 text-cyan-200">Ice Giant</span>`;
        break;
      default:
        typeBadge = `<span class="px-2 py-1 rounded text-xs bg-gray-500/50 text-gray-200">${p.bodyType || "N/A"}</span>`;
    }

    const earthMass =
      p.mass
        ? (p.mass.massValue * Math.pow(10, p.mass.massExponent) / 5.972e24).toFixed(3)
        : "N/A";

    tr.innerHTML = `
      <td class="px-4 py-3 sticky left-0 bg-slate-800 z-10">
        <div class="flex items-center space-x-3">
          <div class="w-7 h-7 rounded-full" style="background:${color}"></div>
          <span class="font-semibold">${p.englishName}</span>
        </div>
      </td>
      <td class="px-4 py-3">${(p.semimajorAxis / 149597870.7).toFixed(2)}</td>
      <td class="px-4 py-3">${(p.meanRadius * 2).toLocaleString()}</td>
      <td class="px-4 py-3">${earthMass}</td>
      <td class="px-4 py-3">${p.sideralOrbit ? p.sideralOrbit + " days" : "N/A"}</td>
      <td class="px-4 py-3">${p.moons ? p.moons.length : 0}</td>
      <td class="px-4 py-3">${typeBadge}</td>
    `;

    tbody.appendChild(tr);
  });
}

fetchPlanets().then(() => displayPlanetsComparison(planetsList));