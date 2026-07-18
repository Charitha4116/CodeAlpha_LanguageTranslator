/*=========================================================
    AI LANGUAGE TRANSLATOR
    script.js - Part 1
=========================================================*/

/*=========================================================
    DOM ELEMENTS
=========================================================*/

const inputText = document.getElementById("inputText");
const translatedText = document.getElementById("translatedText");

const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");

const translateBtn = document.getElementById("translateBtn");
const translateText = document.getElementById("translateText");

const swapBtn = document.getElementById("swapBtn");

const copyBtn = document.getElementById("copyBtn");

const downloadBtn = document.getElementById("downloadBtn");
const clearBtn = document.getElementById("clearBtn");

const themeToggle = document.getElementById("themeToggle");

const charCount = document.getElementById("charCount");

const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

/*=========================================================
    CONFIGURATION
=========================================================*/

const API_URL = "http://127.0.0.1:5000/translate";
const HISTORY_KEY = "translator_history";
const THEME_KEY = "translator_theme";
const MAX_HISTORY = 10;

/*=========================================================
    GLOBAL VARIABLES
=========================================================*/

let history = [];

/*=========================================================
    TOAST NOTIFICATION
=========================================================*/

function showToast(message, type = "success") {

    const toast = document.createElement("div");

    toast.className = "toast";

    if (type === "error") {

        toast.style.background = "#ef4444";

    } else {

        toast.style.background = "#2563eb";

    }

    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.remove();

    }, 2500);

}

/*=========================================================
    LOADING BUTTON
=========================================================*/

function startLoading() {

    translateBtn.disabled = true;

    translateText.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Translating...';

}

function stopLoading() {

    translateBtn.disabled = false;

    translateText.innerHTML =
        '<i class="fa-solid fa-language"></i> Translate';

}

/*=========================================================
    CHARACTER COUNTER
=========================================================*/

function updateCharacterCount() {

    charCount.textContent =
        inputText.value.length + " Characters";

}

inputText.addEventListener("input", updateCharacterCount);

/*=========================================================
    LOCAL STORAGE
=========================================================*/

function saveToStorage(key, value) {

    localStorage.setItem(
        key,
        JSON.stringify(value)
    );

}

function loadFromStorage(key, defaultValue) {

    const data = localStorage.getItem(key);

    if (!data) {

        return defaultValue;

    }

    try {

        return JSON.parse(data);

    }

    catch {

        return defaultValue;

    }

}

/*=========================================================
    TRANSLATION HISTORY
=========================================================*/

function saveHistory(original, translated) {

    history.unshift({

        original,
        translated,
        time: new Date().toLocaleString()

    });

    if (history.length > MAX_HISTORY) {

        history.pop();

    }

    saveToStorage(HISTORY_KEY, history);

    renderHistory();

}

function renderHistory() {

    historyList.innerHTML = "";

    if (history.length === 0) {

        historyList.innerHTML =
            '<p class="empty-history">No translations yet.</p>';

        return;

    }

    history.forEach(item => {

        const div = document.createElement("div");

        div.className = "history-item";

        div.innerHTML = `
            <strong>Original:</strong><br>
            ${item.original}
            <br><br>

            <strong>Translated:</strong><br>
            ${item.translated}
            <br><br>

            <small>${item.time}</small>
        `;

        historyList.appendChild(div);

    });

}

/*=========================================================
    INITIALIZE
=========================================================*/

function initialize() {

    updateCharacterCount();

    history = loadFromStorage(HISTORY_KEY, []);

    renderHistory();

}

initialize();
/*=========================================================
    AI LANGUAGE TRANSLATOR
    script.js - Part 2
=========================================================*/

/*=========================================================
    TRANSLATE TEXT
=========================================================*/

async function translateTextFunction() {

    const text = inputText.value.trim();
   

    if (text === "") {

        showToast("Please enter some text.", "error");

        inputText.focus();

        return;

    }

    startLoading();

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                text: text,

                source: sourceLanguage.value,

                target: targetLanguage.value

            })

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(data.error || "Translation Failed");

        }

        translatedText.value = data.translation;

        saveHistory(text, data.translation);

        showToast("Translation Successful");

    }

    catch (error) {

        console.error(error);

        translatedText.value = "";

        showToast("Unable to connect to backend.", "error");

    }

    finally {

        stopLoading();

    }

}

/*=========================================================
    TRANSLATE BUTTON
=========================================================*/

translateBtn.addEventListener(

    "click",

    translateTextFunction

);

/*=========================================================
    CTRL + ENTER
=========================================================*/

inputText.addEventListener(

    "keydown",

    (event) => {

        if (event.ctrlKey && event.key === "Enter") {

            event.preventDefault();

            translateTextFunction();

        }

    }

);

/*=========================================================
    SWAP LANGUAGES
=========================================================*/

swapBtn.addEventListener("click", () => {

    const tempLanguage = sourceLanguage.value;

    sourceLanguage.value = targetLanguage.value;

    targetLanguage.value = tempLanguage;

    const tempText = inputText.value;

    inputText.value = translatedText.value;

    translatedText.value = tempText;

    updateCharacterCount();

    showToast("Languages Swapped");

});

/*=========================================================
    COPY
=========================================================*/

copyBtn.addEventListener("click", async () => {

    if (translatedText.value.trim() === "") {

        showToast("Nothing to copy.", "error");

        return;

    }

    try {

        await navigator.clipboard.writeText(translatedText.value);

        showToast("Copied Successfully");

    }

    catch {

        showToast("Copy Failed", "error");

    }

});

/*=========================================================
    DOWNLOAD
=========================================================*/

downloadBtn.addEventListener("click", () => {

    if (translatedText.value.trim() === "") {

        showToast("Nothing to download.", "error");

        return;

    }

    const blob = new Blob(

        [translatedText.value],

        {

            type: "text/plain"

        }

    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "translation.txt";

    link.click();

    URL.revokeObjectURL(url);

    showToast("Download Started");

});

/*=========================================================
    CLEAR
=========================================================*/

clearBtn.addEventListener("click", () => {

    inputText.value = "";

    translatedText.value = "";

    updateCharacterCount();

    inputText.focus();

    showToast("Editor Cleared");

});

/*=========================================================
    CLEAR HISTORY
=========================================================*/

clearHistoryBtn.addEventListener("click", () => {

    history = [];

    localStorage.removeItem(HISTORY_KEY);

    renderHistory();

    showToast("History Cleared");

});
/*=========================================================
    AI LANGUAGE TRANSLATOR
    script.js - Part 3
=========================================================*/


/*=========================================================
    THEME TOGGLE
=========================================================*/

function loadTheme() {

    const theme =
        localStorage.getItem(THEME_KEY);

    if (theme === "dark") {

        document.body.classList.add("dark");

        themeToggle.textContent = "☀️";

    }

}

loadTheme();

themeToggle.addEventListener(

    "click",

    () => {

        document.body.classList.toggle("dark");

        if (

            document.body.classList.contains("dark")

        ) {

            localStorage.setItem(

                THEME_KEY,

                "dark"

            );

            themeToggle.textContent = "☀️";

        }

        else {

            localStorage.setItem(

                THEME_KEY,

                "light"

            );

            themeToggle.textContent = "🌙";

        }

    }

);

/*=========================================================
    BACKEND CONNECTION CHECK
=========================================================*/

async function checkBackend() {

    try {

        const response =
            await fetch("http://127.0.0.1:5000/");

        if (response.ok) {

            console.log("✅ Backend Connected");

        }

    }

    catch {

        console.warn("⚠ Backend Not Running");

    }

}

checkBackend();
/*=========================================================
    AI LANGUAGE TRANSLATOR
    script.js - Part 4
=========================================================*/

/*=========================================================
    AUTO RESIZE TEXTAREA
=========================================================*/

function autoResize(textarea) {

    textarea.style.height = "auto";

    textarea.style.height = textarea.scrollHeight + "px";

}

inputText.addEventListener("input", () => {

    autoResize(inputText);

});

translatedText.addEventListener("input", () => {

    autoResize(translatedText);

});

/*=========================================================
    PREVENT SAME SOURCE & TARGET
=========================================================*/

targetLanguage.addEventListener("change", () => {

    if (sourceLanguage.value === targetLanguage.value) {

        showToast(
            "Source and Target languages are the same.",
            "error"
        );

    }

});

/*=========================================================
    PAGE SHORTCUTS
=========================================================*/

document.addEventListener("keydown", (event) => {

    /* Ctrl + L = Clear */

    if (event.ctrlKey && event.key.toLowerCase() === "l") {

        event.preventDefault();

        clearBtn.click();

    }

    /* Ctrl + D = Download */

    if (event.ctrlKey && event.key.toLowerCase() === "d") {

        event.preventDefault();

        downloadBtn.click();

    }

    /* Ctrl + Shift + C = Copy */

    if (

        event.ctrlKey &&

        event.shiftKey &&

        event.key.toLowerCase() === "c"

    ) {

        event.preventDefault();

        copyBtn.click();

    }

});

/*=========================================================
    PLACEHOLDER ANIMATION
=========================================================*/

const placeholders = [

    "Type your text here...",

    "Enter any sentence...",

    "Translate instantly...",

    "Hello World!",

    "నమస్తే",

    "Bonjour",

    "Hola",

    "こんにちは"

];

let placeholderIndex = 0;

setInterval(() => {

    placeholderIndex++;

    if (placeholderIndex >= placeholders.length) {

        placeholderIndex = 0;

    }

    inputText.placeholder = placeholders[placeholderIndex];

}, 3000);

/*=========================================================
    PAGE LOADED
=========================================================*/

window.addEventListener("load", () => {

    updateCharacterCount();

    renderHistory();

    loadTheme();

    console.log("✅ AI Language Translator Loaded");

});

/*=========================================================
    END OF FILE
=========================================================*/