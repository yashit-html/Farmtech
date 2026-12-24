
// FARMTECH - JAVASCRIPT


// DASHBOARD FEATURE MESSAGES

function showFeature(featureName) {

    const message = document.getElementById("feature-message");

    message.textContent =
        featureName + " is coming soon to FarmTech!";

}


// SIGN IN SCREEN

function showSignIn() {

    document.getElementById("signin-screen").hidden = false;
    document.getElementById("signup-screen").hidden = true;
    document.getElementById("dashboard-screen").hidden = true;
    document.getElementById("crop-screen").hidden = true;
    document.getElementById("weather-screen").hidden = true;

}


// CREATE ACCOUNT SCREEN

function showCreateAccount() {

    document.getElementById("signin-screen").hidden = true;
    document.getElementById("signup-screen").hidden = false;
    document.getElementById("dashboard-screen").hidden = true;
    document.getElementById("crop-screen").hidden = true;
    document.getElementById("weather-screen").hidden = true;

}


// DEMONSTRATION SIGN IN

function demoSignIn(event) {

    event.preventDefault();

    document.getElementById("signin-screen").hidden = true;
    document.getElementById("signup-screen").hidden = true;
    document.getElementById("dashboard-screen").hidden = false;
    document.getElementById("crop-screen").hidden = true;
    document.getElementById("weather-screen").hidden = true;

}


// DEMONSTRATION ACCOUNT CREATION

function demoCreateAccount(event) {

    event.preventDefault();

    alert("Demo account form completed! You can now try the Sign In screen.");

    showSignIn();

}


// CROP MONITORING CENTRE

function showCropDashboard() {

    document.getElementById("dashboard-screen").hidden = true;
    document.getElementById("crop-screen").hidden = false;
    document.getElementById("weather-screen").hidden = true;

}


// CROP INFORMATION

function showCropInfo() {

    const crop = document.getElementById("crop-select").value;

    const information = document.getElementById("crop-information");

    const crops = {

        Wheat: "Wheat is a major Indian crop. It generally grows well in cool weather and well-drained soil.",

        Rice: "Rice is an important Indian food crop. It generally needs warm weather and plenty of water.",

        Cotton: "Cotton is an important fibre crop. It generally grows well in warm weather and suitable soil.",

        Maize: "Maize is a versatile crop. It generally grows well in warm weather and fertile, well-drained soil."

    };

    if (crop === "") {

        information.textContent = "Please select a crop first.";

    } else {

        information.textContent = crops[crop];

    }

}


// WEATHER MONITORING CENTRE

function showWeatherDashboard() {

    document.getElementById("dashboard-screen").hidden = true;
    document.getElementById("crop-screen").hidden = true;
    document.getElementById("weather-screen").hidden = false;

}


// RETURN TO MAIN DASHBOARD

function showDashboard() {

    document.getElementById("crop-screen").hidden = true;
    document.getElementById("weather-screen").hidden = true;
    document.getElementById("dashboard-screen").hidden = false;

}
