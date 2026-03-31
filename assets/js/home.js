const fallbackProfiles = [
  {
    id: 1,
    name: "Aisha Khan",
    age: 20,
    department: "Computer Science",
    year: "2nd Year",
    score: 42,
    interests: ["Poetry", "Night walks", "Cafe hopping"],
    bio: "Usually found between lab hours and late-evening chai breaks. Looking for someone who likes calm conversations and funny reels.",
    favoriteSpot: "Library lawn",
    lookingFor: "Coffee dates"
  },
  {
    id: 2,
    name: "Rahul Menon",
    age: 21,
    department: "Commerce",
    year: "3rd Year",
    score: 37,
    interests: ["Basketball", "Finance memes", "Cold coffee"],
    bio: "Event club regular, commerce major, and the guy who always knows where the best snacks are on campus.",
    favoriteSpot: "Main canteen",
    lookingFor: "Something serious"
  },
  {
    id: 3,
    name: "Nivetha S",
    age: 19,
    department: "Computer Science",
    year: "1st Year",
    score: 34,
    interests: ["Design", "Indie music", "Coding"],
    bio: "Still new on campus, but already collecting playlists, favorite corners, and good people.",
    favoriteSpot: "Media lab",
    lookingFor: "Study partner"
  },
  {
    id: 4,
    name: "Arjun Rao",
    age: 22,
    department: "Management",
    year: "PG",
    score: 28,
    interests: ["Case studies", "Badminton", "Sunset walks"],
    bio: "MBA student with a soft spot for long campus walks and well-planned dates that feel effortless.",
    favoriteSpot: "Business block terrace",
    lookingFor: "Just vibing"
  },
  {
    id: 5,
    name: "Meera Joseph",
    age: 20,
    department: "English",
    year: "2nd Year",
    score: 31,
    interests: ["Books", "Journaling", "Open mics"],
    bio: "Writes tiny poems in the margins of notebooks and says yes to every bookstore trip.",
    favoriteSpot: "Humanities corridor",
    lookingFor: "Coffee dates"
  },
  {
    id: 6,
    name: "Kiran Patel",
    age: 21,
    department: "Psychology",
    year: "3rd Year",
    score: 26,
    interests: ["Podcasts", "Sketching", "Campus festivals"],
    bio: "The friend who remembers everybody's birthday and somehow makes every group project less stressful.",
    favoriteSpot: "Psych block steps",
    lookingFor: "Something serious"
  }
];

let allProfiles = [];
let filteredProfiles = [];
let isDemoMode = false;

document.addEventListener("DOMContentLoaded", async function () {
  bindFilters();
  await initializeSessionAndProfiles();
});

async function initializeSessionAndProfiles() {
  try {
    const sessionResponse = await fetch("api/session.php");
    const session = await sessionResponse.json();

    if (!sessionResponse.ok) {
      throw new Error("Session endpoint unavailable");
    }

    if (!session.loggedIn || !session.user) {
      window.location.href = "pages/login.html";
      return;
    }

    document.getElementById("welcomeUser").textContent = session.user.fullName || session.user.username;
    document.getElementById("modeNote").textContent = "Verified student feed. Use the filters to narrow your vibe.";
    await loadProfiles();
  } catch (error) {
    isDemoMode = true;
    document.getElementById("welcomeUser").textContent = "Campus Guest";
    document.getElementById("modeNote").textContent = "Demo mode is active because the backend is not running yet. You can still preview the student experience.";
    allProfiles = fallbackProfiles.slice().sort(function (a, b) {
      return b.score - a.score;
    });
    refreshFiltersAndCards();
  }
}

function bindFilters() {
  document.getElementById("searchInput").addEventListener("input", applyFilters);
  document.getElementById("departmentFilter").addEventListener("change", applyFilters);
  document.getElementById("yearFilter").addEventListener("change", applyFilters);
  document.getElementById("clearFiltersBtn").addEventListener("click", clearFilters);
}

async function logout() {
  if (!isDemoMode) {
    await fetch("api/logout.php", {
      method: "POST"
    });
  }

  window.location.href = "pages/login.html";
}

async function loadProfiles() {
  const profilesContainer = document.getElementById("profiles");
  profilesContainer.innerHTML = '<div class="empty-state">Loading campus matches...</div>';

  try {
    const response = await fetch("api/profiles.php");
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Unable to load profiles");
    }

    allProfiles = result.profiles.map(normalizeProfile);
    refreshFiltersAndCards();
  } catch (error) {
    isDemoMode = true;
    document.getElementById("modeNote").textContent = "Demo mode is active because campus data could not be loaded from the backend yet.";
    allProfiles = fallbackProfiles.slice().sort(function (a, b) {
      return b.score - a.score;
    });
    refreshFiltersAndCards();
  }
}

async function likeUser(id) {
  if (isDemoMode) {
    allProfiles = allProfiles.map(function (profile) {
      if (profile.id === id) {
        return { ...profile, score: profile.score + 1 };
      }

      return profile;
    }).sort(function (a, b) {
      return b.score - a.score;
    });

    applyFilters();
    return;
  }

  try {
    const response = await fetch("api/like-profile.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ profileId: id })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      return;
    }

    await loadProfiles();
  } catch (error) {
    console.error("Unable to update interest score", error);
  }
}

function normalizeProfile(profile) {
  return {
    ...profile,
    department: profile.department || profile.course || "General",
    interests: Array.isArray(profile.interests)
      ? profile.interests
      : String(profile.interests || "")
          .split(",")
          .map(function (item) {
            return item.trim();
          })
          .filter(Boolean),
    bio: profile.bio || "Open to meeting someone genuine on campus.",
    favoriteSpot: profile.favoriteSpot || profile.favorite_spot || "Campus courtyard",
    lookingFor: profile.lookingFor || profile.looking_for || "Coffee dates"
  };
}

function refreshFiltersAndCards() {
  populateSelect("departmentFilter", getUniqueValues("department"), "All departments");
  populateSelect("yearFilter", getUniqueValues("year"), "All years");
  applyFilters();
}

function populateSelect(selectId, values, defaultLabel) {
  const select = document.getElementById(selectId);
  const currentValue = select.value || "all";

  select.innerHTML = `<option value="all">${defaultLabel}</option>`;

  values.forEach(function (value) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });

  select.value = values.includes(currentValue) ? currentValue : "all";
}

function getUniqueValues(key) {
  return Array.from(new Set(allProfiles.map(function (profile) {
    return profile[key];
  }))).sort();
}

function applyFilters() {
  const search = document.getElementById("searchInput").value.trim().toLowerCase();
  const department = document.getElementById("departmentFilter").value;
  const year = document.getElementById("yearFilter").value;

  filteredProfiles = allProfiles.filter(function (profile) {
    const searchableText = [
      profile.name,
      profile.department,
      profile.year,
      profile.bio,
      profile.favoriteSpot,
      profile.lookingFor,
      profile.interests.join(" ")
    ].join(" ").toLowerCase();

    const matchesSearch = search === "" || searchableText.includes(search);
    const matchesDepartment = department === "all" || profile.department === department;
    const matchesYear = year === "all" || profile.year === year;

    return matchesSearch && matchesDepartment && matchesYear;
  });

  filteredProfiles.sort(function (a, b) {
    return b.score - a.score;
  });
  updateStats();
  displayUsers();
}

function clearFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("departmentFilter").value = "all";
  document.getElementById("yearFilter").value = "all";
  applyFilters();
}

function updateStats() {
  document.getElementById("profileCount").textContent = String(allProfiles.length);
  document.getElementById("departmentCount").textContent = String(getUniqueValues("department").length);
  document.getElementById("topScore").textContent = String(allProfiles[0] ? allProfiles[0].score : 0);
  document.getElementById("resultsLabel").textContent = `Showing ${filteredProfiles.length} profile${filteredProfiles.length === 1 ? "" : "s"}`;
}

function displayUsers() {
  const profilesContainer = document.getElementById("profiles");

  if (filteredProfiles.length === 0) {
    profilesContainer.innerHTML = '<div class="empty-state">No students match those filters yet. Try another department, year, or search term.</div>';
    return;
  }

  profilesContainer.innerHTML = filteredProfiles.map(function (user, index) {
    return `
      <article class="card">
        <div class="card-top">
          <div>
            <span class="rank">Rank #${index + 1}</span>
            <div class="name-row">
              <h4>${user.name}</h4>
              <span>${user.age}</span>
            </div>
            <p class="meta">${user.department} | ${user.year}</p>
          </div>
          <div class="avatar">${getInitials(user.name)}</div>
        </div>

        <p class="looking-for">Looking for: ${user.lookingFor}</p>
        <p class="bio">${user.bio}</p>

        <div class="tag-list">
          ${user.interests.slice(0, 4).map(function (interest) {
            return `<span class="tag">${interest}</span>`;
          }).join("")}
        </div>

        <div class="card-footer">
          <div>
            <p class="spot">Favorite spot: ${user.favoriteSpot}</p>
            <p class="score">Campus Interest Score: ${user.score}</p>
          </div>
          <button onclick="likeUser(${user.id})">Show Interest</button>
        </div>
      </article>
    `;
  }).join("");
}

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map(function (part) {
      return part[0].toUpperCase();
    })
    .join("");
}

const departmentFilter = document.getElementById('departmentFilter');
const departmentOptions = ['EEE', 'ECE', 'Mechanical', 'CSE'];

function populateDepartmentFilter() {
  departmentFilter.innerHTML = `
    <option value="">All departments</option>
    ${departmentOptions.map(dept => `<option value="${dept}">${dept}</option>`).join('')}`
  `;
}

populateDepartmentFilter();
