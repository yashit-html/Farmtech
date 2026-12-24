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
