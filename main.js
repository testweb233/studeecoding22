function searchBooks() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let books = document.getElementsByClassName("book-item");

  for (let i = 0; i < books.length; i++) {
    let text = books[i].innerText.toLowerCase();
    books[i].style.display = text.includes(input) ? "block" : "none";
  }
}

const sections = {
  beginner: ["beginnerSection1", "beginnerSection2"],
  intermediate: ["intermediateSection"],
  webdeveloper: ["webdeveloperSection1", "webdeveloperSection2", "webdeveloperSection3", "webdeveloperSection4"]
};

function filterBooks(category, event) {
  currentCategory = category;

  // Button styling
  const buttons = document.querySelectorAll(".category-btn");
  buttons.forEach(btn => {
    btn.classList.remove("btn-primary", "active");
    btn.classList.add("btn-outline-primary");
  });
  event.target.classList.remove("btn-outline-primary");
  event.target.classList.add("btn-primary", "active");

  // Hide all sections first
  Object.values(sections).flat().forEach(id => {
    document.getElementById(id).style.display = "none";
  });

  // Show relevant sections
  if (category === "all") {
    Object.values(sections).flat().forEach(id => {
      document.getElementById(id).style.display = "block";
    });
  } else {
    sections[category].forEach(id => {
      document.getElementById(id).style.display = "block";
    });
  }

  applyFilters();
}

// =====================

function applyFilters() {
  const searchValue = document.getElementById("searchInput").value.toLowerCase();
  const books = document.querySelectorAll(".book-item");

  books.forEach(book => {
    const title = book.dataset.title.toLowerCase();
    const level = book.dataset.level.toLowerCase();

    const section = book.closest("section");
    const sectionVisible = section && section.style.display !== "none";

    const matchSearch = title.includes(searchValue);
    const matchCategory = currentCategory === "all" || level === currentCategory;

    if (matchSearch && matchCategory && sectionVisible) {
      book.style.display = "block";
    } else {
      book.style.display = "none";
    }
  });
}



// =====================
// Overlay & Form Logic
// =====================

// Get overlay buttons
const overlay = document.getElementById('overlay');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const continueBtn = document.getElementById('continueBtn');

// Get form elements
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const loginCancel = document.getElementById('loginCancel');
const signupCancel = document.getElementById('signupCancel');

// Function to hide overlay
function hideOverlay() {
  overlay.style.display = 'none';
  document.body.classList.remove('overlay-active');
}



// =====================
// Button Click Events
// =====================

// Show login form
loginBtn.addEventListener('click', () => {
  overlay.style.display = 'none';
  loginForm.style.display = 'block';
  document.body.classList.add('overlay-active');
});

// Show signup form
signupBtn.addEventListener('click', () => {
  overlay.style.display = 'none';
  signupForm.style.display = 'block';
  document.body.classList.add('overlay-active');
});

// Continue as guest
continueBtn.addEventListener('click', () => {
  alert("You are viewing as guest. Please Log In or Sign Up for full access.");
  hideOverlay();
});

// Cancel buttons for forms
loginCancel.addEventListener('click', () => {
  loginForm.style.display = 'none';
  overlay.style.display = 'flex';
});

signupCancel.addEventListener('click', () => {
  signupForm.style.display = 'none';
  overlay.style.display = 'flex';
});

// Prevent scroll when overlay/form active
document.body.classList.add('overlay-active');

// LOGIN form submit
const loginFormElement = document.getElementById('loginFormElement');
loginFormElement.addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent page reload

  // Get user input
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  // Demo: log info
  console.log("Login Info:", { email, password });
  alert(`Welcome back! Your email: ${email}`);

  // Hide form & overlay
  loginForm.style.display = 'none';
  overlay.style.display = 'none';
  document.body.classList.remove('overlay-active');

  // Show main content (if hidden)
  const mainContent = document.getElementById('mainContent');
  if(mainContent) mainContent.style.display = 'block';
});

// SIGN UP form submit
const signupFormElement = document.getElementById('signupFormElement');
signupFormElement.addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent page reload

  // Get user input
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;

  // Demo: log info
  console.log("Sign Up Info:", { name, email, password });
  alert(`Thank you for signing up, ${name}!`);

  // Hide form & overlay
  signupForm.style.display = 'none';
  overlay.style.display = 'none';
  document.body.classList.remove('overlay-active');

  // Show main content
  const mainContent = document.getElementById('mainContent');
  if(mainContent) mainContent.style.display = 'block';
});


  // Favorite Part
function addToFavorite(title, description, image, link) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  let exists = favorites.some(book => book.title === title);
  if (exists) {
    alert("This book is already in your favorites ❤︎");
    return;
  }

  favorites.push({ title, description, image, link });
  localStorage.setItem("favorites", JSON.stringify(favorites));

  alert("Added to favorites ❤︎");
}

