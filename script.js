// FARMTECH - JAVASCRIPT

function showFeature(featureName) {
    const message = document.getElementById("feature-message");

    message.textContent = featureName + " is coming soon to FarmTech!";
}
function showMessage(feature) {
    alert("Welcome to FarmTech! You selected: " + feature);
}
