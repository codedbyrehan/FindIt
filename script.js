// FindIt - beginner-friendly password manager demonstration.
// Use dummy information only. This project does not securely protect passwords.

const authScreen = document.getElementById("authScreen");
const dashboard = document.getElementById("dashboard");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const formHeading = document.getElementById("formHeading");
const formDescription = document.getElementById("formDescription");
const switchLine = document.getElementById("switchLine");
const formMessage = document.getElementById("formMessage");

const passwordModal = document.getElementById("passwordModal");
const passwordForm = document.getElementById("passwordForm");
const passwordList = document.getElementById("passwordList");
const emptyMessage = document.getElementById("emptyMessage");

let currentUser = null;
let editingId = null;

// Get all registered demo users from Local Storage.
function getUsers() {
  return JSON.parse(localStorage.getItem("findItUsers")) || [];
}

// Get the saved website accounts for the logged-in user.
function getPasswords() {
  return JSON.parse(localStorage.getItem("findItPasswords_" + currentUser.email)) || [];
}

// Save website accounts in Local Storage.
function savePasswords(passwords) {
  localStorage.setItem("findItPasswords_" + currentUser.email, JSON.stringify(passwords));
}

// Change the page from login to signup.
function showSignup() {
  loginForm.classList.add("hide");
  signupForm.classList.remove("hide");
  formHeading.textContent = "Create your account";
  formDescription.textContent = "Sign up to start organising your accounts.";
  switchLine.innerHTML = 'Already have an account? <button id="showLogin" class="link-button" type="button">Log in</button>';
  document.getElementById("showLogin").addEventListener("click", showLogin);
  formMessage.textContent = "";
}

// Change the page from signup to login.
function showLogin() {
  signupForm.classList.add("hide");
  loginForm.classList.remove("hide");
  formHeading.textContent = "Welcome back";
  formDescription.textContent = "Log in to find all your saved accounts.";
  switchLine.innerHTML = 'Don\'t have an account? <button id="showSignup" class="link-button" type="button">Sign up</button>';
  document.getElementById("showSignup").addEventListener("click", showSignup);
  formMessage.textContent = "";
}

document.getElementById("showSignup").addEventListener("click", showSignup);

// Create a new demo account.
signupForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPassword").value;
  const users = getUsers();

  const userExists = users.some(function(user) {
    return user.email === email;
  });

  if (userExists) {
    formMessage.textContent = "This email already has an account.";
    return;
  }

  users.push({ name: name, email: email, password: password });
  localStorage.setItem("findItUsers", JSON.stringify(users));

  signupForm.reset();
  formMessage.textContent = "Account created. Please log in.";
  showLogin();
  formMessage.textContent = "Account created. Please log in.";
});

// Check the login details.
loginForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const users = getUsers();

  const matchedUser = users.find(function(user) {
    return user.email === email && user.password === password;
  });

  if (matchedUser) {
    currentUser = matchedUser;
    openDashboard();
  } else {
    formMessage.textContent = "Incorrect email or password.";
  }
});

// Display the dashboard after a successful login.
function openDashboard() {
  authScreen.classList.add("hide");
  dashboard.classList.remove("hide");

  document.getElementById("userName").textContent = currentUser.name;
  document.getElementById("userEmail").textContent = currentUser.email;
  document.getElementById("userAvatar").textContent = currentUser.name.charAt(0).toUpperCase();

  displayPasswords();
}

// Log out and return to the login page.
document.getElementById("logoutButton").addEventListener("click", function() {
  currentUser = null;
  dashboard.classList.add("hide");
  authScreen.classList.remove("hide");
  loginForm.reset();
  formMessage.textContent = "";
});

// Open the popup for adding a password.
function openAddForm() {
  editingId = null;
  passwordForm.reset();
  document.getElementById("modalHeading").textContent = "Add a password";
  document.getElementById("saveButton").textContent = "Save password";
  document.getElementById("websitePassword").type = "password";
  document.getElementById("showPasswordButton").textContent = "Show";
  passwordModal.classList.remove("hide");
}

document.getElementById("addButton").addEventListener("click", openAddForm);
document.getElementById("firstAddButton").addEventListener("click", openAddForm);
document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("cancelButton").addEventListener("click", closeModal);

function closeModal() {
  passwordModal.classList.add("hide");
}

// Save a new password or update an existing one.
passwordForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const website = document.getElementById("websiteName").value.trim();
  const username = document.getElementById("websiteEmail").value.trim();
  const password = document.getElementById("websitePassword").value;
  const passwords = getPasswords();

  if (editingId === null) {
    const newRecord = {
      id: Date.now(),
      website: website,
      username: username,
      password: password
    };
    passwords.push(newRecord);
  } else {
    const record = passwords.find(function(item) {
      return item.id === editingId;
    });
    record.website = website;
    record.username = username;
    record.password = password;
  }

  savePasswords(passwords);
  closeModal();
  displayPasswords();
});

// Create a button for editing or deleting a card.
function createIconButton(symbol, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "icon-button";
  button.textContent = symbol;
  button.title = label;
  return button;
}

// Show all saved accounts on the dashboard.
function displayPasswords() {
  const passwords = getPasswords();
  const searchText = document.getElementById("searchInput").value.toLowerCase();

  const matchingPasswords = passwords.filter(function(item) {
    return item.website.toLowerCase().includes(searchText) ||
           item.username.toLowerCase().includes(searchText);
  });

  passwordList.innerHTML = "";

  matchingPasswords.forEach(function(item) {
    const card = document.createElement("article");
    card.className = "password-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const icon = document.createElement("div");
    icon.className = "website-icon";
    icon.textContent = item.website.charAt(0).toUpperCase();

    const info = document.createElement("div");
    info.className = "website-info";

    const websiteTitle = document.createElement("h3");
    websiteTitle.textContent = item.website;

    const usernameText = document.createElement("p");
    usernameText.textContent = item.username;

    info.appendChild(websiteTitle);
    info.appendChild(usernameText);

    const cardButtons = document.createElement("div");
    cardButtons.className = "card-buttons";

    const editButton = createIconButton("✎", "Edit");
    editButton.addEventListener("click", function() {
      editPassword(item.id);
    });

    const deleteButton = createIconButton("×", "Delete");
    deleteButton.addEventListener("click", function() {
      deletePassword(item.id);
    });

    cardButtons.appendChild(editButton);
    cardButtons.appendChild(deleteButton);
    top.appendChild(icon);
    top.appendChild(info);
    top.appendChild(cardButtons);

    const passwordLine = document.createElement("div");
    passwordLine.className = "password-line";

    const passwordText = document.createElement("span");
    passwordText.className = "password-value";
    passwordText.textContent = "••••••••";

    const actions = document.createElement("div");
    actions.className = "password-actions";

    const showButton = document.createElement("button");
    showButton.textContent = "Show";
    let isPasswordVisible = false;

    showButton.addEventListener("click", function() {
      isPasswordVisible = !isPasswordVisible;
      passwordText.textContent = isPasswordVisible ? item.password : "••••••••";
      showButton.textContent = isPasswordVisible ? "Hide" : "Show";
    });

    const copyButton = document.createElement("button");
    copyButton.textContent = "Copy";
    copyButton.addEventListener("click", function() {
      navigator.clipboard.writeText(item.password).then(function() {
        copyButton.textContent = "Copied";
        setTimeout(function() {
          copyButton.textContent = "Copy";
        }, 1200);
      }).catch(function() {
        alert("Copy is not available in this browser.");
      });
    });

    actions.appendChild(showButton);
    actions.appendChild(copyButton);
    passwordLine.appendChild(passwordText);
    passwordLine.appendChild(actions);

    card.appendChild(top);
    card.appendChild(passwordLine);
    passwordList.appendChild(card);
  });

  document.getElementById("totalPasswords").textContent = passwords.length;

  const websiteNames = passwords.map(function(item) {
    return item.website.toLowerCase();
  });
  const uniqueWebsites = new Set(websiteNames);
  document.getElementById("totalWebsites").textContent = uniqueWebsites.size;

  if (matchingPasswords.length === 0) {
    emptyMessage.classList.remove("hide");
    if (passwords.length === 0) {
      emptyMessage.querySelector("h3").textContent = "No accounts found";
      emptyMessage.querySelector("p").textContent = "Add a website account to start using your password manager.";
      document.getElementById("firstAddButton").classList.remove("hide");
    } else {
      emptyMessage.querySelector("h3").textContent = "No matching accounts";
      emptyMessage.querySelector("p").textContent = "Try searching with a different word.";
      document.getElementById("firstAddButton").classList.add("hide");
    }
  } else {
    emptyMessage.classList.add("hide");
  }
}

// Put an existing password's details into the form.
function editPassword(id) {
  const passwords = getPasswords();
  const record = passwords.find(function(item) {
    return item.id === id;
  });

  editingId = id;
  document.getElementById("websiteName").value = record.website;
  document.getElementById("websiteEmail").value = record.username;
  document.getElementById("websitePassword").value = record.password;
  document.getElementById("modalHeading").textContent = "Edit password";
  document.getElementById("saveButton").textContent = "Update password";
  passwordModal.classList.remove("hide");
}

// Delete a saved password after asking for confirmation.
function deletePassword(id) {
  const shouldDelete = confirm("Do you want to delete this saved account?");
  if (shouldDelete === false) {
    return;
  }

  const passwords = getPasswords();
  const updatedPasswords = passwords.filter(function(item) {
    return item.id !== id;
  });

  savePasswords(updatedPasswords);
  displayPasswords();
}

// Search accounts when the user types.
document.getElementById("searchInput").addEventListener("input", displayPasswords);

// Show or hide the password inside the popup.
document.getElementById("showPasswordButton").addEventListener("click", function() {
  const passwordInput = document.getElementById("websitePassword");

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    this.textContent = "Hide";
  } else {
    passwordInput.type = "password";
    this.textContent = "Show";
  }
});
