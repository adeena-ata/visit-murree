/* =========================================================
   Visit Murree - script.js
   Group: Byte Voyagers   |   CSC-114 ICT Project, Deliverable 3

   This one file is linked on EVERY page, just before </body>:
       <script src="js/script.js"></script>

   It has 4 features:
     1. Dark mode button          (all pages)
     2. Trip enquiry form check   (plan.html)
     3. Trip cost calculator      (plan.html)
     4. FAQ accordion             (plan.html)

   Each feature first checks that its HTML exists on the page.
   So the same file works on every page without errors.
   ========================================================= */


/* ---------------------------------------------------------
   FEATURE 1: DARK MODE
   A button with id="themeToggle" adds or removes the class
   "dark" on <body>. The CSS file has the dark colours.
   The choice is remembered with localStorage, so the next
   page opens in the same mode.
   --------------------------------------------------------- */
var themeButton = document.getElementById("themeToggle");

// Read the saved choice (inside try, because some browsers block storage)
var savedTheme = null;
try {
    savedTheme = localStorage.getItem("murreeTheme");
} catch (e) {
    savedTheme = null;
}

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

function updateThemeButtonText() {
    if (!themeButton) return;
    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "☀ Light mode";
    } else {
        themeButton.textContent = "🌙 Dark mode";
    }
}

if (themeButton) {
    updateThemeButtonText();

    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark");   // switch on/off
        updateThemeButtonText();

        // Save the new choice
        try {
            if (document.body.classList.contains("dark")) {
                localStorage.setItem("murreeTheme", "dark");
            } else {
                localStorage.setItem("murreeTheme", "light");
            }
        } catch (e) {
            // storage not allowed: dark mode still works on this page
        }
    });
}


/* ---------------------------------------------------------
   FEATURE 2: TRIP ENQUIRY FORM VALIDATION
   When the user presses Submit, we check every field.
   If something is wrong, a red message appears under that
   field and the form is NOT sent.
   --------------------------------------------------------- */
var tripForm = document.getElementById("tripForm");

// Small helper: show a message under a field
function showError(fieldId, message) {
    var field = document.getElementById(fieldId);
    var errorBox = document.getElementById(fieldId + "Error");
    if (errorBox) errorBox.textContent = message;
    if (field) {
        if (message === "") {
            field.classList.remove("input-error");
        } else {
            field.classList.add("input-error");
        }
    }
}

if (tripForm) {
    tripForm.addEventListener("submit", function (event) {
        event.preventDefault();      // stop the page from reloading
        var isValid = true;          // we assume OK until a check fails

        // --- Name: at least 3 letters, only letters and spaces
        var name = document.getElementById("fullName").value.trim();
        var namePattern = /^[A-Za-z ]{3,}$/;
        if (name === "") {
            showError("fullName", "Please enter your name.");
            isValid = false;
        } else if (!namePattern.test(name)) {
            showError("fullName", "Name should have at least 3 letters and no numbers.");
            isValid = false;
        } else {
            showError("fullName", "");
        }

        // --- Email: must look like something@something.something
        var email = document.getElementById("email").value.trim();
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") {
            showError("email", "Please enter your email.");
            isValid = false;
        } else if (!emailPattern.test(email)) {
            showError("email", "Please enter a valid email, e.g. ali@gmail.com");
            isValid = false;
        } else {
            showError("email", "");
        }

        // --- Phone: Pakistani mobile, 11 digits starting with 03
        var phone = document.getElementById("phone").value.trim();
        var phonePattern = /^03[0-9]{9}$/;
        if (!phonePattern.test(phone)) {
            showError("phone", "Enter an 11-digit mobile number starting with 03.");
            isValid = false;
        } else {
            showError("phone", "");
        }

        // --- Travel date: must be today or later
        var dateValue = document.getElementById("travelDate").value;
        if (dateValue === "") {
            showError("travelDate", "Please choose your travel date.");
            isValid = false;
        } else {
            var chosen = new Date(dateValue + "T00:00:00");
            var today = new Date();
            today.setHours(0, 0, 0, 0);
            if (chosen < today) {
                showError("travelDate", "The travel date cannot be in the past.");
                isValid = false;
            } else {
                showError("travelDate", "");
            }
        }

        // --- Number of travellers: 1 to 20
        var people = Number(document.getElementById("travellers").value);
        if (!(people >= 1 && people <= 20)) {
            showError("travellers", "Number of travellers must be between 1 and 20.");
            isValid = false;
        } else {
            showError("travellers", "");
        }

        // --- Show the result
        var formMessage = document.getElementById("formMessage");
        if (isValid) {
            formMessage.textContent = "Thank you, " + name +
                "! Your trip enquiry has been received. We will email you soon.";
            formMessage.className = "form-success";
            tripForm.reset();
        } else {
            formMessage.textContent = "Please correct the fields marked in red.";
            formMessage.className = "form-fail";
        }
    });
}


/* ---------------------------------------------------------
   FEATURE 3: TRIP COST CALCULATOR
   The user picks nights, travellers, hotel type and
   transport. We multiply and show an estimated total.
   (Prices are rough examples for the demo.)
   --------------------------------------------------------- */
/* ---------------------------------------------------------
   FEATURE 3: TRIP COST CALCULATOR
   The user picks nights, travellers, hotel type and
   transport. We multiply and show an estimated total.
   (Prices are rough examples for the demo.)
   --------------------------------------------------------- */
var calcButton = document.getElementById("calcButton");

// Helper: turn "Rs 5,000" or "5000" into the number 5000
// (returns 0 if nothing usable is found)
function readNumber(elementId) {
    var element = document.getElementById(elementId);
    if (!element) return 0;
    var cleaned = String(element.value).replace(/[^0-9.]/g, "");
    var number = parseFloat(cleaned);
    return isNaN(number) ? 0 : number;
}

if (calcButton) {
    calcButton.addEventListener("click", function (event) {
        event.preventDefault();   // stops the button from submitting a form

        var result = document.getElementById("calcResult");
        if (!result) return;

        var nights = readNumber("calcNights");
        var people = readNumber("calcPeople");
        var hotelPerNight = readNumber("calcHotel");
        var transportPerPerson = readNumber("calcTransport");

        // Nights and travellers must be whole numbers, at least 1
        if (nights < 1 || people < 1 || nights !== Math.floor(nights) || people !== Math.floor(people)) {
            result.textContent = "Please enter whole numbers: at least 1 night and 1 traveller.";
            return;
        }

        // Hotel and transport must have been chosen
        if (hotelPerNight <= 0) {
            result.textContent = "Please select a hotel type.";
            return;
        }
        if (transportPerPerson <= 0) {
            result.textContent = "Please select a transport option.";
            return;
        }

        // One room for every 2 people (rounded up)
        var rooms = Math.ceil(people / 2);
        var hotelCost = hotelPerNight * rooms * nights;
        var foodCost = 1500 * people * nights;          // Rs 1500 per person per day
        var transportCost = transportPerPerson * people;
        var total = hotelCost + foodCost + transportCost;

        result.innerHTML =
            "Hotel (" + rooms + " room" + (rooms > 1 ? "s" : "") + "): Rs " + hotelCost.toLocaleString("en-US") + "<br>" +
            "Food: Rs " + foodCost.toLocaleString("en-US") + "<br>" +
            "Transport: Rs " + transportCost.toLocaleString("en-US") + "<br>" +
            "<strong>Estimated total: Rs " + total.toLocaleString("en-US") + "</strong>";
    });
}


/* ---------------------------------------------------------
   FEATURE 4: FAQ ACCORDION
   Each question is a button with class "faq-question".
   Clicking it opens its answer (the next element) and
   closes the others.
   --------------------------------------------------------- */
var questions = document.querySelectorAll(".faq-question");

for (var i = 0; i < questions.length; i++) {
    questions[i].addEventListener("click", function () {
        var answer = this.nextElementSibling;
        var isOpen = answer.classList.contains("open");

        // close all answers first
        for (var j = 0; j < questions.length; j++) {
            questions[j].nextElementSibling.classList.remove("open");
            questions[j].classList.remove("active");
        }

        // then open this one (if it was closed)
        if (!isOpen) {
            answer.classList.add("open");
            this.classList.add("active");
        }
    });
}
