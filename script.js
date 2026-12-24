
let currentLanguage = "en";

const translations = {
    en: {
        tagline: "Smarter Farming. Stronger India.",
        language: "Language:",
        signIn: "Sign In",
        welcome: "Welcome to FarmTech!",
        email: "Email Address",
        password: "Password",
        emailPlaceholder: "Enter your email",
        passwordPlaceholder: "Enter your password",
        noAccount: "Don't have an account?",
        createAccount: "Create Account",
        joinFarmTech: "Join the FarmTech community!",
        fullName: "Full Name",
        namePlaceholder: "Enter your name",
        createPasswordPlaceholder: "Create a password",
        alreadyAccount: "Already have an account?",
        farmerDashboard: "FARMER DASHBOARD",
        dashboardTitle: "Welcome to FarmTech",
        dashboardSubtitle: "Technology, information and support for Indian agriculture.",
        cropMonitoring: "Crop Monitoring",
        cropDescription: "Explore information about important crops.",
        openCentre: "Open Centre",
        smartIrrigation: "Smart Irrigation",
        irrigationDescription: "Explore smarter irrigation solutions.",
        explore: "Explore",
        weatherUpdates: "Weather Updates",
        weatherDescription: "View the weather information centre.",
        farmAssistant: "Farm Assistant",
        assistantDescription: "Explore helpful farming support.",
        signOut: "Sign Out",
        cropCentre: "CROP INFORMATION CENTRE",
        selectCrop: "Select a crop to view basic information.",
        chooseCrop: "Choose a crop",
        wheat: "Wheat",
        rice: "Rice",
        cotton: "Cotton",
        maize: "Maize",
        viewInformation: "View Crop Information",
        backDashboard: "Back to Dashboard",
        weatherCentre: "WEATHER INFORMATION CENTRE",
        weatherIntro: "Weather information for agricultural planning.",
        temperature: "Temperature",
        humidity: "Humidity",
        rainfall: "Rainfall",
        conditions: "Weather Conditions",
        notAvailable: "Not available",
        weatherNotice: "Live weather data is not connected yet.",
        footerText: "Technology for Better Farming",
        selectFirst: "Please select a crop first.",
        cropInfo: {
            Wheat: "Wheat is a major Indian crop. It generally grows well in cool weather and well-drained soil.",
            Rice: "Rice is an important Indian food crop. It generally needs warm weather and plenty of water.",
            Cotton: "Cotton is an important fibre crop. It generally grows well in warm weather and suitable soil.",
            Maize: "Maize is a versatile crop. It generally grows well in warm weather and fertile, well-drained soil."
        },
        irrigationComing: "Smart Irrigation features are coming soon to FarmTech!",
        assistantComing: "Farm Assistant features are coming soon to FarmTech!",
        accountDemo: "Demo account form completed! You can now try the Sign In screen."
    },

    hi: {
        tagline: "स्मार्ट खेती। मजबूत भारत।",
        language: "भाषा:",
        signIn: "साइन इन करें",
        welcome: "FarmTech में आपका स्वागत है!",
        email: "ईमेल पता",
        password: "पासवर्ड",
        emailPlaceholder: "अपना ईमेल दर्ज करें",
        passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
        noAccount: "क्या आपका खाता नहीं है?",
        createAccount: "खाता बनाएँ",
        joinFarmTech: "FarmTech समुदाय से जुड़ें!",
        fullName: "पूरा नाम",
        namePlaceholder: "अपना नाम दर्ज करें",
        createPasswordPlaceholder: "पासवर्ड बनाएँ",
        alreadyAccount: "क्या आपका पहले से खाता है?",
        farmerDashboard: "किसान डैशबोर्ड",
        dashboardTitle: "FarmTech में आपका स्वागत है",
        dashboardSubtitle: "भारतीय कृषि के लिए तकनीक, जानकारी और सहायता।",
        cropMonitoring: "फसल निगरानी",
        cropDescription: "महत्वपूर्ण फसलों के बारे में जानकारी देखें।",
        openCentre: "केंद्र खोलें",
        smartIrrigation: "स्मार्ट सिंचाई",
        irrigationDescription: "बेहतर सिंचाई के तरीके जानें।",
        explore: "देखें",
        weatherUpdates: "मौसम जानकारी",
        weatherDescription: "मौसम जानकारी केंद्र देखें।",
        farmAssistant: "कृषि सहायक",
        assistantDescription: "खेती से जुड़ी उपयोगी सहायता देखें।",
        signOut: "साइन आउट",
        cropCentre: "फसल जानकारी केंद्र",
        selectCrop: "जानकारी देखने के लिए फसल चुनें।",
        chooseCrop: "फसल चुनें",
        wheat: "गेहूँ",
        rice: "चावल",
        cotton: "कपास",
        maize: "मक्का",
        viewInformation: "फसल की जानकारी देखें",
        backDashboard: "डैशबोर्ड पर वापस जाएँ",
        weatherCentre: "मौसम जानकारी केंद्र",
        weatherIntro: "कृषि योजना के लिए मौसम की जानकारी।",
        temperature: "तापमान",
        humidity: "नमी",
        rainfall: "वर्षा",
        conditions: "मौसम की स्थिति",
        notAvailable: "उपलब्ध नहीं",
        weatherNotice: "लाइव मौसम डेटा अभी जुड़ा नहीं है।",
        footerText: "बेहतर खेती के लिए तकनीक",
        selectFirst: "कृपया पहले एक फसल चुनें।",
        cropInfo: {
            Wheat: "गेहूँ भारत की प्रमुख फसलों में से एक है। यह आमतौर पर ठंडे मौसम और अच्छी जल निकासी वाली मिट्टी में उगता है।",
            Rice: "चावल भारत की एक महत्वपूर्ण खाद्य फसल है। इसे आमतौर पर गर्म मौसम और पर्याप्त पानी की आवश्यकता होती है।",
            Cotton: "कपास एक महत्वपूर्ण रेशेदार फसल है। यह आमतौर पर गर्म मौसम और उपयुक्त मिट्टी में उगती है।",
            Maize: "मक्का एक बहुउपयोगी फसल है। यह आमतौर पर गर्म मौसम और उपजाऊ, अच्छी जल निकासी वाली मिट्टी में उगता है।"
        },
        irrigationComing: "स्मार्ट सिंचाई की सुविधाएँ जल्द ही FarmTech में आएँगी!",
        assistantComing: "कृषि सहायक की सुविधाएँ जल्द ही FarmTech में आएँगी!",
        accountDemo: "डेमो खाता फ़ॉर्म पूरा हुआ! अब आप साइन इन स्क्रीन आज़मा सकते हैं।"
    },

    mr: {
        tagline: "स्मार्ट शेती. सक्षम भारत.",
        language: "भाषा:",
        signIn: "साइन इन करा",
        welcome: "FarmTech मध्ये आपले स्वागत आहे!",
        email: "ईमेल पत्ता",
        password: "पासवर्ड",
        emailPlaceholder: "तुमचा ईमेल टाका",
        passwordPlaceholder: "तुमचा पासवर्ड टाका",
        noAccount: "तुमचे खाते नाही का?",
        createAccount: "खाते तयार करा",
        joinFarmTech: "FarmTech समुदायात सामील व्हा!",
        fullName: "पूर्ण नाव",
        namePlaceholder: "तुमचे नाव टाका",
        createPasswordPlaceholder: "पासवर्ड तयार करा",
        alreadyAccount: "तुमचे आधीच खाते आहे का?",
        farmerDashboard: "शेतकरी डॅशबोर्ड",
        dashboardTitle: "FarmTech मध्ये आपले स्वागत आहे",
        dashboardSubtitle: "भारतीय शेतीसाठी तंत्रज्ञान, माहिती आणि मदत.",
        cropMonitoring: "पीक निरीक्षण",
        cropDescription: "महत्त्वाच्या पिकांची माहिती जाणून घ्या.",
        openCentre: "केंद्र उघडा",
        smartIrrigation: "स्मार्ट सिंचन",
        irrigationDescription: "आधुनिक सिंचन पद्धती जाणून घ्या.",
        explore: "पाहा",
        weatherUpdates: "हवामान माहिती",
        weatherDescription: "हवामान माहिती केंद्र पाहा.",
        farmAssistant: "शेती सहाय्यक",
        assistantDescription: "शेतीसाठी उपयुक्त मदत जाणून घ्या.",
        signOut: "साइन आउट करा",
        cropCentre: "पीक माहिती केंद्र",
        selectCrop: "माहिती पाहण्यासाठी पीक निवडा.",
        chooseCrop: "पीक निवडा",
        wheat: "गहू",
        rice: "तांदूळ",
        cotton: "कापूस",
        maize: "मका",
        viewInformation: "पिकाची माहिती पाहा",
        backDashboard: "डॅशबोर्डवर परत जा",
        weatherCentre: "हवामान माहिती केंद्र",
        weatherIntro: "शेतीच्या नियोजनासाठी हवामानाची माहिती.",
        temperature: "तापमान",
        humidity: "आर्द्रता",
        rainfall: "पाऊस",
        conditions: "हवामानाची स्थिती",
        notAvailable: "उपलब्ध नाही",
        weatherNotice: "थेट हवामान माहिती अजून जोडलेली नाही.",
        footerText: "चांगल्या शेतीसाठी तंत्रज्ञान",
        selectFirst: "कृपया आधी पीक निवडा.",
        cropInfo: {
            Wheat: "गहू हे भारतातील प्रमुख पिकांपैकी एक आहे. ते साधारणपणे थंड हवामानात आणि पाण्याचा चांगला निचरा होणाऱ्या जमिनीत वाढते.",
            Rice: "तांदूळ हे भारतातील महत्त्वाचे अन्नपीक आहे. त्याला साधारणपणे उबदार हवामान आणि भरपूर पाण्याची गरज असते.",
            Cotton: "कापूस हे महत्त्वाचे तंतू पीक आहे. ते साधारणपणे उबदार हवामानात आणि योग्य जमिनीत वाढते.",
            Maize: "मका हे बहुउपयोगी पीक आहे. ते साधारणपणे उबदार हवामानात आणि सुपीक, पाण्याचा चांगला निचरा होणाऱ्या जमिनीत वाढते."
        },
        irrigationComing: "स्मार्ट सिंचन सुविधा लवकरच FarmTech मध्ये येतील!",
        assistantComing: "शेती सहाय्यक सुविधा लवकरच FarmTech मध्ये येतील!",
        accountDemo: "डेमो खाते फॉर्म पूर्ण झाला! आता तुम्ही साइन इन स्क्रीन वापरून पाहू शकता."
    }
};

function applyLanguage() {
    const words = translations[currentLanguage];

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (words[key] !== undefined) {
            element.textContent = words[key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;

        if (words[key] !== undefined) {
            element.placeholder = words[key];
        }
    });
}

function changeLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;
    applyLanguage();

    // Refresh crop information if a crop is already selected.
    const crop = document.getElementById("crop-select").value;

    if (crop && !document.getElementById("crop-screen").hidden) {
        showCropInfo();
    }
}

function showScreen(screenId) {
    const screens = [
        "signin-screen",
        "signup-screen",
        "dashboard-screen",
        "crop-screen",
        "weather-screen"
    ];

    screens.forEach(id => {
        document.getElementById(id).hidden = id !== screenId;
    });

    document.getElementById("feature-message").textContent = "";
}

function showSignIn() {
    showScreen("signin-screen");
}

function showCreateAccount() {
    showScreen("signup-screen");
}

function demoSignIn(event) {
    event.preventDefault();
    showScreen("dashboard-screen");
}

function demoCreateAccount(event) {
    event.preventDefault();

    alert(translations[currentLanguage].accountDemo);
    showSignIn();
}

function showFeature(featureName) {
    const words = translations[currentLanguage];

    const messages = {
        irrigation: words.irrigationComing,
        assistant: words.assistantComing
    };

    document.getElementById("feature-message").textContent =
        messages[featureName] || "";
}

function showCropDashboard() {
    document.getElementById("crop-information").textContent = "";
    showScreen("crop-screen");
}

function showCropInfo() {
    const crop = document.getElementById("crop-select").value;
    const information = document.getElementById("crop-information");
    const words = translations[currentLanguage];

    if (!crop) {
        information.textContent = words.selectFirst;
        return;
    }

    information.textContent = words.cropInfo[crop];
}

function showWeatherDashboard() {
    showScreen("weather-screen");
}

function showDashboard() {
    showScreen("dashboard-screen");
}

// Start the website in English.
applyLanguage();
