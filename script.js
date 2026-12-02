// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===

const MY_NAME = "Deekshith Gowda B C";

const MY_BRANCH = "1st Year Engineering Student";

const MY_BIO = "Curious builder exploring web development, AI, and creative tech.";

const THEME_COLOR = "#14b8a6"; // Try "#f59e0b", "#ef4444", "#3b82f6", "#a855f7"

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Git & GitHub",
  "VS Code",
  "REST APIs"
];

const HOBBIES = [
  "🏏 Cricket",
  "♟️ Chess",
  "🎨 Poster Design",
  "🤖 Robotics & Tinkering",
  "🎵 Music"
];

const PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data using JavaScript",
  "AI Study Buddy | Interactive prompt assistant powered by Groq API",
  "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

const GITHUB_URL = "https://github.com/your-username";

const LINKEDIN_URL = "https://linkedin.com/in/your-username";

// === STOP EDITING BELOW THIS LINE ===

// 1. Apply theme colors via CSS variables
const root = document.documentElement;
root.style.setProperty("--accent", THEME_COLOR);
root.style.setProperty("--bg", BACKGROUND_COLOR);
root.style.setProperty("--card", CARD_COLOR);

// 2. Populate Hero, Navbar, and Footer text
document.title = `${MY_NAME} | Portfolio`;
document.getElementById("nav-brand").textContent = MY_NAME;
document.getElementById("branch-badge").textContent = MY_BRANCH;
document.getElementById("hero-name").textContent = MY_NAME;
document.getElementById("hero-bio").textContent = MY_BIO;
document.getElementById("footer-name").textContent = MY_NAME;
document.getElementById("footer-year").textContent = new Date().getFullYear();

// 3. Set Footer social links
document.getElementById("github-link").href = GITHUB_URL;
document.getElementById("linkedin-link").href = LINKEDIN_URL;

// 4. Render Skills
const skillsContainer = document.getElementById("skills-list");
SKILLS.forEach((skill) => {
  const pill = document.createElement("div");
  pill.className = "skill-pill";
  pill.textContent = skill;
  skillsContainer.appendChild(pill);
});

// 5. Render Projects (splits "Title | Description")
const projectsContainer = document.getElementById("projects-list");
PROJECTS.forEach((item) => {
  const parts = item.split("|");
  const title = (parts[0] || "Untitled Project").trim();
  const description = (parts[1] || "").trim();

  const card = document.createElement("article");
  card.className = "project-card";

  const heading = document.createElement("h3");
  heading.textContent = title;

  const text = document.createElement("p");
  text.textContent = description;

  card.appendChild(heading);
  card.appendChild(text);
  projectsContainer.appendChild(card);
});

// 6. Render Hobbies & handle "+ Add Hobby"
const hobbiesContainer = document.getElementById("hobbies-list");

function addHobbyCard(hobbyText) {
  const card = document.createElement("div");
  card.className = "hobby-card";
  card.textContent = hobbyText;
  hobbiesContainer.appendChild(card);
}

HOBBIES.forEach(addHobbyCard);

const hobbyForm = document.getElementById("hobby-form");
const hobbyInput = document.getElementById("hobby-input");

hobbyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const newHobby = hobbyInput.value.trim();
  if (!newHobby) return;

  HOBBIES.push(newHobby);
  addHobbyCard(newHobby);
  hobbyInput.value = "";
});

// 7. Mobile Navbar Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});