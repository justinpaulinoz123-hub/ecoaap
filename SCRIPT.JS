// script.js
document.addEventListener("DOMContentLoaded", () => {
  showSection("perfil");

  initPerfil();
  initReciclar();
  initBanco();
  initRanking();

  // Animación botones
  document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("mousedown", () => {
      btn.style.transform = "scale(0.95)";
    });
    btn.addEventListener("mouseup", () => {
      btn.style.transform = "scale(1)";
    });
  });
});

// --- NAVEGACIÓN ---
function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

// --- TOAST 🔔 ---
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return; // evita errores

  toast.textContent = msg;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

// --- NIVELES 🌱 ---
function getLevel(points) {
  if (points >= 100) return "🌳 Eco Héroe";
  if (points >= 50) return "🌿 Avanzado";
  return "🌱 Novato";
}

// --- PERFIL ---
function initPerfil() {
  const container = document.getElementById("perfil");

  container.innerHTML = `
    <div class="card">
      <h2>👤 Perfiles</h2>
      <div id="profiles"></div>
      <input type="text" id="nameInput" placeholder="Nuevo perfil">
      <button id="createBtn">➕ Crear perfil</button>
    </div>
  `;

  document.getElementById("createBtn").addEventListener("click", createProfile);
  loadProfiles();
}

// --- RECICLAR ♻️ ---
function initReciclar() {
  const container = document.getElementById("reciclar");

  container.innerHTML = `
    <div class="card">
      <h2>♻️ Reciclar</h2>
      <p>🎯 Misión: recicla 3 objetos</p>
      <button id="addPointsBtn">Reciclar (+10 pts)</button>
    </div>
  `;

  document.getElementById("addPointsBtn").addEventListener("click", () => {
    addPoints(10);
    showToast("♻️ +10 puntos!");
  });
}

// --- BANCO ---
function initBanco() {
  const container = document.getElementById("banco");

  container.innerHTML = `
    <div class="card">
      <h2>💰 Mi saldo</h2>
      <p id="balance">Saldo: 0 pts</p>
    </div>
  `;

  updateBalance();
}

// --- RANKING 🏆 ---
function initRanking() {
  const container = document.getElementById("ranking");

  container.innerHTML = `
    <div class="card">
      <h2>🏆 Ranking verde</h2>
      <div id="leaderboard"></div>
    </div>
  `;

  loadLeaderboard();
}

// --- STORAGE ---
function getProfiles() {
  return JSON.parse(localStorage.getItem("profiles")) || [];
}

function saveProfiles(profiles) {
  localStorage.setItem("profiles", JSON.stringify(profiles));
}

// --- CREAR PERFIL ---
function createProfile() {
  const input = document.getElementById("nameInput");
  const name = input.value.trim();

  if (!name) {
    alert("Escribe un nombre");
    return;
  }

  let profiles = getProfiles();

  profiles.push({
    id: Date.now(),
    name: name,
    points: 0
  });

  saveProfiles(profiles);

  input.value = "";

  loadProfiles();
  loadLeaderboard();
  updateBalance();
}

// --- CARGAR PERFILES ---
function loadProfiles() {
  const container = document.getElementById("profiles");
  container.innerHTML = "";

  const profiles = getProfiles();

  profiles.forEach(p => {
    const btn = document.createElement("button");

    btn.textContent = `${p.name} (${getLevel(p.points)}) - ${p.points} pts`;

    btn.onclick = () => {
      localStorage.setItem("activeProfile", p.id);
      showToast("Perfil activo: " + p.name);
      updateBalance();
    };

    container.appendChild(btn);
  });
}

// --- SUMAR PUNTOS ---
function addPoints(points) {
  let profiles = getProfiles();
  let activeId = localStorage.getItem("activeProfile");

  if (!activeId) {
    alert("Selecciona un perfil primero");
    return;
  }

  profiles = profiles.map(p => {
    if (p.id == activeId) {
      p.points += points;
    }
    return p;
  });

  saveProfiles(profiles);

  loadProfiles();
  loadLeaderboard();
  updateBalance();
}

// --- BALANCE ---
function updateBalance() {
  const balanceText = document.getElementById("balance");

  let profiles = getProfiles();
  let activeId = localStorage.getItem("activeProfile");

  const active = profiles.find(p => p.id == activeId);

  if (active) {
    balanceText.textContent = `Saldo: ${active.points} pts 💰`;
  } else {
    balanceText.textContent = "Saldo: 0 pts";
  }
}

// --- RANKING CON MEDALLAS ---
function loadLeaderboard() {
  const container = document.getElementById("leaderboard");
  container.innerHTML = "";

  let profiles = getProfiles();

  profiles.sort((a, b) => b.points - a.points);

  profiles.forEach((p, index) => {
    const div = document.createElement("div");

    let medal = "";
    if (index === 0) medal = "🥇";
    else if (index === 1) medal = "🥈";
    else if (index === 2) medal = "🥉";

    div.textContent = `${medal} ${p.name} - ${p.points} pts`;

    container.appendChild(div);
  });
}