//console.log("SCRIPT LOADED");
alert("Script Connected");
function openRegister() {
    document.getElementById("registerPopup").style.display = "block";
}

function closePopup() {
    document.getElementById("registerPopup").style.display = "none";
}

function showPasswordStep() {

    const email = document.getElementById("registerEmail").value;

    if (email === "") {

        alert("Please enter email");

        return;
    }

    document.getElementById("emailStep").style.display = "none";

    document.getElementById("passwordStep").style.display = "block";
}


function openLogin() {
    document.getElementById("loginPopup").style.display = "block";
}

function closeLogin() {
    document.getElementById("loginPopup").style.display = "none";
}

let cart = 0;

function addToCart() {
    cart++;

    document.getElementById("cartCount").innerText = cart;

    alert("Item added to cart!");
}

function toggleVegMenu() {

    let vegMenu = document.getElementById("vegMenu");

    if (vegMenu.style.display === "block") {
        vegMenu.style.display = "none";
    } else {
        vegMenu.style.display = "block";
    }
}

function toggleNonVegMenu() {

    let nonVegMenu = document.getElementById("nonVegMenu");

    if (nonVegMenu.style.display === "block") {
        nonVegMenu.style.display = "none";
    } else {
        nonVegMenu.style.display = "block";
    }
}


async function registerUser() {

    //console.log("REGISTER CLICKED");
    //alert("BUTTON CLICKED");

    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    if (email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    try {
        //console.log("Sending request...");

        const response = await fetch("http://127.0.0.1:5000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        //console.log("Response from backend:", data);

        alert(data.message);

        // Clear fields
        document.getElementById("registerEmail").value = "";
        document.getElementById("registerPassword").value = "";

        // Close popup
        closePopup();

    } catch (error) {
        console.log("FETCH ERROR:", error);
        alert("Request failed");
    }
}

function addMenuItem(itemName) {

    cart++;

    document.getElementById("cartCount").innerText = cart;

    alert(itemName + " added to cart!");
}

async function loginUser() {

    const email = document.getElementById("loginEmail").value;

    const password = document.getElementById("loginPassword").value;

    if (email === "" || password === "") {

        alert("Please fill all fields");

        return;
    }

    try {

        const response = await fetch("http://127.0.0.1:5000/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        // LOGIN SUCCESS

        if (response.ok) {

            document.getElementById("welcomeMessage").style.display = "block";

            document.getElementById("welcomeMessage").innerText =
                "Hello " + email + ", Welcome to Chop & Chew 🍔";

            document.getElementById("logoutButton").style.display = "inline-block";

            // Clear fields

            document.getElementById("loginEmail").value = "";

            document.getElementById("loginPassword").value = "";

            // Close popup

            closeLogin();

        }

        // LOGIN FAILED

        else {

            alert(data.message);
        }

    } catch(error) {

        console.log(error);

        alert("Login Failed");
    }
}

function logoutUser() {

    // Hide welcome message

    document.getElementById("welcomeMessage").style.display = "none";

    // Hide logout button

    document.getElementById("logoutButton").style.display = "none";

    // Show logout message

    alert("You have successfully logged out.");
}