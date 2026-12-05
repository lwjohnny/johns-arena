// SECTION 1: List of eFootball and PUBG Mobile Setups with Pictures
const setups = [
  {
    game: "eFootball",
    title: "4-2-1-3 Quick Counter",
    note: "Fast attacking passes with wide wingers.",
    image: "images/efootball.jpg"
  },
  {
    game: "PUBG Mobile",
    title: "M416 + UMP45 Loadout",
    note: "Smooth mid-range spray and close-range speed.",
    image: "images/pubg.jpg"
  },
  {
    game: "eFootball",
    title: "4-3-3 Possession",
    note: "Short passes to control midfield tempo.",
    image: "images/efootball1.jpg"
  },
  {
    game: "PUBG Mobile",
    title: "AKM + Mini14 Combo",
    note: "Strong close damage plus long-range shots.",
    image: "images/pubg1.jpg"
  }
];

// SECTION 2: Filter and Display Picture Cards
function showSetups(selectedGame) {
  const box = document.getElementById("cards-box");
  box.innerHTML = "";

  for (let i = 0; i < setups.length; i++) {
    const item = setups[i];
    if (selectedGame === "All" || item.game === selectedGame) {
      box.innerHTML += `
        <div class="card">
          <img src="${item.image}" alt="${item.title}" />
          <h3>${item.title}</h3>
          <p><strong>${item.game}</strong> — ${item.note}</p>
        </div>
      `;
    }
  }
}

// SECTION 3: Join Friend Group Tab & Form Logic
const gameTabs = document.querySelectorAll(".tab-btn");
const gameSelect = document.getElementById("game-select");
const joinForm = document.getElementById("join-group-form");
const joinOutput = document.getElementById("join-output");

gameTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    gameTabs.forEach((btn) => btn.classList.remove("active"));
    tab.classList.add("active");

    if (gameSelect) {
      gameSelect.value = tab.dataset.game;
    }
  });
});

if (gameSelect) {
  gameSelect.addEventListener("change", () => {
    gameTabs.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.game === gameSelect.value);
    });
  });
}

if (joinForm && joinOutput) {
  joinForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const usernameInput = document.getElementById("username-input");
    const username = usernameInput ? usernameInput.value.trim() : "";
    const game = gameSelect ? gameSelect.value : "";

    if (!username || !game) {
      joinOutput.textContent = "Please enter a username and select PUBG Mobile or eFootball.";
      return;
    }

    joinOutput.textContent = `Request submitted for "${username}" to join the ${game} friend group!`;
    joinForm.reset();

    // Keep PUBG Mobile selected by default after reset
    if (gameSelect) {
      gameSelect.value = "PUBG Mobile";
    }
    gameTabs.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.game === "PUBG Mobile");
    });
  });
}

// Show all cards when the page first loads
showSetups("All");