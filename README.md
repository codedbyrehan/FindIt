# FindIt - Password Manager (HTML, CSS and JavaScript)

## Run the project
1. Extract this ZIP file.
2. Open the `FindIt_Password_Manager` folder in VS Code.
3. Open `index.html` in a browser (double-clicking it also works).
4. Sign up with dummy details, log in, and test the dashboard.

No frameworks, libraries, build tools, or server are required. An internet connection is only needed to load the optional Google Font; the website works with fallback fonts if offline.

## Features
- Signup and login screens
- Dashboard for website accounts
- Add, show/hide, copy, edit and delete saved records
- Search by website or username
- Total saved password and website counts
- Logout
- Responsive layout for smaller screens
- Browser Local Storage for this learning demonstration

## Security warning
FindIt is a front-end educational project, NOT a real secure password manager. It stores demo account details and website passwords in browser Local Storage as readable data. Anyone with access to the browser profile or developer tools may be able to read them. Do not enter real passwords, personal information, or credentials you use elsewhere. A production password manager needs secure authentication, strong encryption, safe key management, careful backend design, and independent security testing. This demo does not provide those protections.

## Topics to study

### HTML
1. Basic HTML document structure (`html`, `head`, `body`)
2. Forms and form submission
3. Input types: text, email, password and search
4. Labels and buttons
5. `id` and `class` attributes
6. Semantic tags: `section`, `aside`, `main`, `header`, `footer`
7. Linking CSS and JavaScript files

### CSS
1. CSS syntax, selectors and properties
2. Colors, fonts and backgrounds
3. Box model: content, padding, border and margin
4. Flexbox for alignment
5. CSS Grid for card layouts
6. Borders, border-radius and box-shadow
7. Hover and focus states
8. Responsive design and media queries
9. Hiding elements using a CSS class

### JavaScript (study in this order)
1. `let` and `const` variables
2. Strings, numbers, arrays and objects
3. Functions
4. `if`, `else` and `return`
5. Loops and array methods: `forEach`, `find`, `filter`, `some`, `map`
6. DOM selection: `getElementById`, `querySelector`
7. DOM creation: `createElement`, `appendChild`
8. Events: `click`, `submit`, `input`
9. `addEventListener()`
10. Form values and `preventDefault()`
11. `textContent`, `innerHTML` and `classList`
12. Local Storage: `getItem()` and `setItem()`
13. JSON: `JSON.parse()` and `JSON.stringify()`
14. `Date.now()` for a simple record ID
15. `confirm()` and `alert()`
16. Clipboard API: `navigator.clipboard.writeText()`

## Important ideas in simple language
- **DOM:** The browser's representation of the HTML page. JavaScript uses it to find and change page elements.
- **Event:** Something that happens, such as a button click or form submission.
- **Event listener:** Code that waits for an event and runs a function when it happens.
- **Array:** A list of items. FindIt uses an array to hold many website records.
- **Object:** A group of related values. Each saved website is one object with an ID, website, username and password.
- **Local Storage:** A small storage area in the browser that keeps data after a page refresh. It is not safe for storing real passwords.
- **JSON:** A text format that helps JavaScript data be saved and loaded.
- **Responsive design:** A layout that adjusts to different screen sizes.

## Suggested project presentation
1. Introduce FindIt and explain the problem it addresses.
2. Show the signup page and explain the form fields.
3. Log in and explain how the app checks the entered details.
4. Explain the dashboard and password cards.
5. Add a sample website record.
6. Demonstrate show/hide, copy, search, edit and delete.
7. Explain how Local Storage and JSON save and load the demo records.
8. Explain the project limitations and why it must not be used for real passwords.

## Functions worth understanding in `script.js`
- `getUsers()` — reads registered demo accounts.
- `getPasswords()` — reads the current user's saved records.
- `savePasswords()` — saves records in Local Storage.
- `showSignup()` and `showLogin()` — switch between authentication forms.
- `openDashboard()` — displays the dashboard after login.
- `displayPasswords()` — creates and displays password cards.
- `openAddForm()` — opens the add-password popup.
- `editPassword()` — fills the popup with an existing record.
- `deletePassword()` — removes a record.
