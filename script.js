// FARMTECH - JAVASCRIPT

function showFeature(featureName) {
    const message = document.getElementById("feature-message");

    message.textContent = featureName + " is coming soon to FarmTech!";
}
function showMessage(feature) {
    alert("Welcome to FarmTech! You selected: " + feature);
}
// CROP MONITORING FUNCTION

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

// FARMTECH SIGN IN SYSTEM
// Demonstration only - not real authentication.

// SHOW SIGN IN SCREEN

function showSignIn() {

    document.getElementById("signin-screen").hidden = false;

    document.getElementById("signup-screen").hidden = true;

    document.getElementById("dashboard-screen").hidden = true;
}


// SHOW CREATE ACCOUNT SCREEN

function showCreateAccount() {

    document.getElementById("signin-screen").hidden = true;

    document.getElementById("signup-screen").hidden = false;

    document.getElementById("dashboard-screen").hidden = true;
}


// DEMONSTRATION SIGN IN

function demoSignIn(event) {

    event.preventDefault();

    document.getElementById("signin-screen").hidden = true;

    document.getElementById("signup-screen").hidden = true;

    document.getElementById("dashboard-screen").hidden = false;
}


// DEMONSTRATION ACCOUNT CREATION

function demoCreateAccount(event) {

    event.preventDefault();

    alert("Demo account form completed! You can now try the Sign In screen.");

    document.getElementById("signup-screen").hidden = true;

    document.getElementById("signin-screen").hidden = false;
}
// OPEN CROP MONITORING CENTRE

function showCropDashboard() {

    document.getElementById("dashboard-screen").hidden = true;

    document.getElementById("crop-screen").hidden = false;

}


// RETURN TO MAIN DASHBOARD
function showCropDashboard() {

    const dashboard = document.getElementById("dashboard-screen");
    const cropScreen = document.getElementById("crop-screen");

    if (!dashboard || !cropScreen) {
        alert("Crop Monitoring screen not found!");
        return;
    }

    dashboard.hidden = true;
    cropScreen.hidden = false;

}
