/*=========================================================
    AI LANGUAGE TRANSLATOR
    languages.js
=========================================================*/

const languages = {

    "auto": "🌐 Auto Detect",

    "en": "English",

    "te": "Telugu",

    "hi": "Hindi",

    "ta": "Tamil",

    "kn": "Kannada",

    "ml": "Malayalam",

    "mr": "Marathi",

    "bn": "Bengali",

    "gu": "Gujarati",

    "pa": "Punjabi",

    "ur": "Urdu",

    "or": "Odia",

    "as": "Assamese",

    "ne": "Nepali",

    "si": "Sinhala",

    "ar": "Arabic",

    "zh-CN": "Chinese (Simplified)",

    "zh-TW": "Chinese (Traditional)",

    "ja": "Japanese",

    "ko": "Korean",

    "fr": "French",

    "de": "German",

    "es": "Spanish",

    "it": "Italian",

    "pt": "Portuguese",

    "ru": "Russian",

    "tr": "Turkish",

    "nl": "Dutch",

    "pl": "Polish",

    "th": "Thai",

    "vi": "Vietnamese",

    "id": "Indonesian"

};

/*=========================================================
    POPULATE LANGUAGE DROPDOWNS
=========================================================*/

window.addEventListener("DOMContentLoaded", () => {

    const sourceLanguage = document.getElementById("sourceLanguage");

    const targetLanguage = document.getElementById("targetLanguage");

    if (!sourceLanguage || !targetLanguage) {

        console.error("Language dropdowns not found.");

        return;

    }

    for (const code in languages) {

        const sourceOption = document.createElement("option");

        sourceOption.value = code;

        sourceOption.textContent = languages[code];

        sourceLanguage.appendChild(sourceOption);

        const targetOption = document.createElement("option");

        targetOption.value = code;

        targetOption.textContent = languages[code];

        targetLanguage.appendChild(targetOption);

    }

    /* Default Languages */

    sourceLanguage.value = "auto";

    targetLanguage.value = "en";

});