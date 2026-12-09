
/* ==========================================
   RANDOM UNIVERSE - APPLICATION ENGINE
   Version 1.0
========================================== */

/* 1. CONTENT DATABASE */

const content = {
    facts: [
        ["Octopuses have three hearts.", "🐙"],
        ["A day on Venus is longer than its year.", "🪐"],
        ["Sharks existed before trees.", "🦈"],
        ["The Moon is slowly moving away from Earth.", "🌕"],
        ["Honey can remain edible for thousands of years when properly stored.", "🍯"],
        ["Bananas are botanically classified as berries.", "🍌"],
        ["A group of flamingos is called a flamboyance.", "🦩"],
        ["The Pacific Ocean is the largest ocean on Earth.", "🌊"],
        ["Light from the Sun takes about 8 minutes to reach Earth.", "☀️"],
        ["Saturn is less dense than water on average.", "🪐"],
        ["There are 60 seconds in a minute, but not every minute is the same length in every scientific context.", "⏱️"],
        ["The human brain contains billions of neurons.", "🧠"],
        ["Water can exist as solid, liquid and gas.", "💧"],
        ["The Eiffel Tower can become slightly taller during hot weather.", "🗼"],
        ["A lightning bolt can heat the surrounding air to extremely high temperatures.", "⚡"]
    ],

    questions: [
        ["If you could travel anywhere in time, where would you go?", "⏳"],
        ["What invention would you create to help humanity?", "💡"],
        ["What is one skill you would love to master?", "🎯"],
        ["If money did not matter, what would you do with your life?", "🌍"],
        ["Which historical event would you like to witness?", "📜"],
        ["If you could live in any fictional universe, which would you choose?", "🎬"],
        ["What does success mean to you?", "🏆"],
        ["If you could ask the universe one question, what would it be?", "🌌"],
        ["What is something you believe everyone should learn?", "📚"],
        ["Which technology do you think will change the future most?", "🤖"],
        ["If you could meet one scientist from history, who would it be?", "🔬"],
        ["What would you explore if you could visit another planet?", "🚀"],
        ["What is a problem in the world you wish you could solve?", "🌎"]
    ],

    ideas: [
        ["Build a personal portfolio website.", "💻"],
        ["Create your own mobile application.", "📱"],
        ["Write a short science fiction story.", "📖"],
        ["Design a website that solves an everyday problem.", "🌐"],
        ["Create a personal learning dashboard.", "📊"],
        ["Build a calculator using JavaScript.", "🧮"],
        ["Create a digital journal.", "📝"],
        ["Design a quiz application.", "❓"],
        ["Build a simple expense tracker.", "💰"],
        ["Create a website about your favourite football team.", "⚽"],
        ["Make an interactive periodic table.", "🧪"],
        ["Build a random movie recommendation website.", "🎥"],
        ["Create a simple weather dashboard.", "⛅"],
        ["Design a website for sharing interesting facts.", "🧠"]
    ],

    challenges: [
        ["Learn five new English words today.", "📚"],
        ["Spend 30 minutes learning something new.", "⏰"],
        ["Solve one programming problem.", "💻"],
        ["Read about a country you have never visited.", "🌍"],
        ["Write down three new ideas.", "✍️"],
        ["Learn one interesting scientific concept.", "🔬"],
        ["Create a small project using JavaScript.", "⚡"],
        ["Explore a new topic for 20 minutes.", "🔎"],
        ["Organize your computer files and folders.", "🗂️"],
        ["Learn five useful keyboard shortcuts.", "⌨️"],
        ["Explain something you learned today in your own words.", "🎓"],
        ["Find and learn about an unfamiliar historical event.", "🏛️"],
        ["Try a new creative activity.", "🎨"]
    ]
};

const categoryInfo = {
    facts: {
        title: "Random Facts",
        emoji: "🧠",
        label: "FACT"
    },
    questions: {
        title: "Random Questions",
        emoji: "❓",
        label: "QUESTION"
    },
    ideas: {
        title: "Creative Ideas",
        emoji: "💡",
        label: "IDEA"
    },
    challenges: {
        title: "Random Challenges",
        emoji: "🎯",
        label: "CHALLENGE"
    }
};


/* 2. BROWSER STORAGE */

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        console.error("Storage loading error:", error);
        return fallback;
    }
}

let favorites = loadData("ru_favorites", []);
let history = loadData("ru_history", []);
let currentItem = null;
let currentView = "home";
let currentCategory = "facts";
let lastGeneratedText = "";

function saveData() {
    localStorage.setItem("ru_favorites", JSON.stringify(favorites));
    localStorage.setItem("ru_history", JSON.stringify(history));
}


/* 3. ELEMENT REFERENCES */

const resultText = document.getElementById("result-text");
const resultEmoji = document.getElementById("result-emoji");
const resultCategory = document.getElementById("result-category");
const resultTime = document.getElementById("result-time");
const favoriteButton = document.getElementById("favorite-btn");

const collectionView = document.getElementById("collection-view");
const homeView = document.getElementById("home-view");
const collectionList = document.getElementById("collection-list");

const collectionTitle = document.getElementById("collection-title");
const collectionDescription = document.getElementById("collection-description");
const clearButton = document.getElementById("clear-btn");

const pageTitle = document.getElementById("page-title");
const toast = document.getElementById("toast");


/* 4. NOTIFICATION MESSAGE */

let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}


/* 5. GENERATE RANDOM CONTENT */

function generateRandom(category = currentCategory) {

    const items = content[category];

    if (!items || items.length === 0) {
        showToast("No content available!");
        return;
    }

    let selected;

    if (items.length > 1) {
        do {
            selected = items[Math.floor(Math.random() * items.length)];
        } while (selected[0] === lastGeneratedText);
    } else {
        selected = items[0];
    }

    lastGeneratedText = selected[0];

    currentCategory = category;

    currentItem = {
        id: category + "-" + selected[0],
        category: category,
        text: selected[0],
        emoji: selected[1],
        time: Date.now()
    };

    displayResult(currentItem);

    history.unshift(currentItem);

    // Keep the most recent 100 discoveries
    history = history.slice(0, 100);

    saveData();

    if (currentView === "history") {
        renderCollection();
    }

    showToast("✨ New discovery generated!");
}


/* 6. DISPLAY RANDOM RESULT */

function displayResult(item) {

    resultText.textContent = item.text;
    resultEmoji.textContent = item.emoji;

    const info = categoryInfo[item.category];

    resultCategory.textContent = info.label;

    resultTime.textContent =
        "Discovered at " +
        new Date(item.time).toLocaleTimeString();

    updateFavoriteButton();
}


/* 7. FAVOURITES */

function isFavorite(item) {
    return favorites.some(favorite => favorite.id === item.id);
}

function updateFavoriteButton() {

    if (!currentItem) return;

    const saved = isFavorite(currentItem);

    favoriteButton.classList.toggle("saved", saved);

    favoriteButton.textContent = saved ? "♥" : "♡";

    favoriteButton.title = saved
        ? "Remove from favourites"
        : "Add to favourites";
}

favoriteButton.addEventListener("click", () => {

    if (!currentItem) {
        showToast("Generate something first!");
        return;
    }

    if (isFavorite(currentItem)) {

        favorites = favorites.filter(
            item => item.id !== currentItem.id
        );

        showToast("Removed from favourites.");

    } else {

        favorites.unshift(currentItem);

        showToast("❤️ Added to favourites!");

    }

    saveData();
    updateFavoriteButton();

    if (currentView === "favorites") {
        renderCollection();
    }
});


/* 8. COPY CONTENT */

async function copyText(text) {

    try {

        await navigator.clipboard.writeText(text);
        showToast("📋 Copied to clipboard!");

    } catch (error) {

        const temporaryInput = document.createElement("textarea");

        temporaryInput.value = text;
        document.body.appendChild(temporaryInput);

        temporaryInput.select();

        try {
            document.execCommand("copy");
            showToast("📋 Copied to clipboard!");
        } catch (copyError) {
            showToast("Unable to copy this text.");
        }

        temporaryInput.remove();
    }
}

document.getElementById("copy-btn").addEventListener("click", () => {

    if (!currentItem) {
        showToast("Generate something first!");
        return;
    }

    copyText(currentItem.text);
});


/* 9. SHARE CONTENT */

document.getElementById("share-btn").addEventListener("click", async () => {

    if (!currentItem) {
        showToast("Generate something first!");
        return;
    }

    const shareData = {
        title: "Random Universe",
        text: currentItem.text
    };

    if (navigator.share) {

        try {
            await navigator.share(shareData);
        } catch (error) {
            if (error.name !== "AbortError") {
                showToast("Sharing was unavailable.");
            }
        }

    } else {

        copyText(currentItem.text);

    }
});


/* 10. GENERATE BUTTONS */

document.getElementById("generate-btn").addEventListener("click", () => {
    generateRandom();
});

document.getElementById("hero-generate").addEventListener("click", () => {

    const categories = Object.keys(content);

    const randomCategory =
        categories[Math.floor(Math.random() * categories.length)];

    generateRandom(randomCategory);

    document.querySelector(".discovery-section").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});


/* 11. CATEGORY CARDS */

document.querySelectorAll("[data-category]").forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;

        generateRandom(category);

        document.querySelector(".discovery-section").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
});


/* 12. NAVIGATION */

const navigationButtons = document.querySelectorAll("[data-view]");

function openView(view) {

    currentView = view;

    navigationButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.view === view
        );
    });

    if (view === "home") {

        homeView.classList.remove("hidden");
        collectionView.classList.add("hidden");

        pageTitle.textContent = "Explore the unknown.";

    } else {

        homeView.classList.add("hidden");
        collectionView.classList.remove("hidden");

        renderCollection();

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

navigationButtons.forEach(button => {

    button.addEventListener("click", () => {

        openView(button.dataset.view);

    });

});


/* 13. COLLECTION DISPLAY */

function createContentCard(item, index) {

    const card = document.createElement("div");

    card.className = "content-item";

    const emoji = document.createElement("span");
    emoji.className = "content-item-emoji";
    emoji.textContent = item.emoji;

    const info = document.createElement("div");
    info.className = "content-item-info";

    const text = document.createElement("p");
    text.textContent = item.text;

    const details = document.createElement("small");

    details.textContent =
        categoryInfo[item.category].title +
        " · " +
        new Date(item.time).toLocaleString();

    info.append(text, details);

    const actions = document.createElement("div");
    actions.className = "content-item-actions";

    const copyButton = document.createElement("button");
    copyButton.className = "small-action";
    copyButton.textContent = "📋 Copy";
    copyButton.dataset.action = "copy";
    copyButton.dataset.index = index;

    const favoriteButton = document.createElement("button");
    favoriteButton.className = "small-action";
    favoriteButton.textContent = isFavorite(item) ? "♥ Saved" : "♡ Save";
    favoriteButton.dataset.action = "favorite";
    favoriteButton.dataset.index = index;

    const useButton = document.createElement("button");
    useButton.className = "small-action";
    useButton.textContent = "View";
    useButton.dataset.action = "view";
    useButton.dataset.index = index;

    actions.append(copyButton, favoriteButton, useButton);

    card.append(emoji, info, actions);

    return card;
}

function renderCollection() {

    collectionList.replaceChildren();

    let items = [];
    let title = "";
    let description = "";

    if (currentView === "favorites") {

        items = favorites;
        title = "Your Favourites";
        description = "All the discoveries you have saved.";

    } else if (currentView === "history") {

        items = history;
        title = "Your History";
        description = "Your recently generated discoveries.";

    } else if (content[currentView]) {

        items = content[currentView].map(item => ({
            id: currentView + "-" + item[0],
            category: currentView,
            text: item[0],
            emoji: item[1],
            time: Date.now()
        }));

        title = categoryInfo[currentView].title;
        description = "Explore everything in this category.";

    }

    collectionTitle.textContent = title;
    collectionDescription.textContent = description;

    pageTitle.textContent = title;

    clearButton.classList.toggle(
        "hidden",
        !["favorites", "history"].includes(currentView) || items.length === 0
    );

    if (items.length === 0) {

        const empty = document.createElement("div");

        empty.className = "empty-state";

        const icon = document.createElement("span");

        icon.textContent =
            currentView === "favorites" ? "♡" : "🌌";

        const heading = document.createElement("strong");

        heading.textContent =
            currentView === "favorites"
                ? "No favourites yet"
                : "Nothing to show yet";

        const descriptionText = document.createElement("p");

        descriptionText.textContent =
            currentView === "favorites"
                ? "Save discoveries you like and they will appear here."
                : "Start generating random content to build your collection.";

        empty.append(icon, heading, descriptionText);

        collectionList.appendChild(empty);

        return;
    }

    items.forEach((item, index) => {

        collectionList.appendChild(
            createContentCard(item, index)
        );

    });
}


/* 14. COLLECTION BUTTON ACTIONS */

collectionList.addEventListener("click", event => {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const index = Number(button.dataset.index);

    let items;

    if (currentView === "favorites") {
        items = favorites;
    } else if (currentView === "history") {
        items = history;
    } else {
        items = content[currentView].map(item => ({
            id: currentView + "-" + item[0],
            category: currentView,
            text: item[0],
            emoji: item[1],
            time: Date.now()
        }));
    }

    const item = items[index];

    if (!item) return;

    if (button.dataset.action === "copy") {

        copyText(item.text);

    }

    if (button.dataset.action === "favorite") {

        if (isFavorite(item)) {

            favorites = favorites.filter(
                favorite => favorite.id !== item.id
            );

            showToast("Removed from favourites.");

        } else {

            favorites.unshift(item);

            showToast("❤️ Added to favourites!");

        }

        saveData();
        renderCollection();
        updateFavoriteButton();

    }

    if (button.dataset.action === "view") {

        currentItem = item;
        currentCategory = item.category;

        displayResult(item);

        openView("home");

        document.querySelector(".discovery-section").scrollIntoView({
            behavior: "smooth"
        });

    }

});


/* 15. CLEAR HISTORY AND FAVOURITES */

clearButton.addEventListener("click", () => {

    if (currentView === "history") {

        const confirmed = confirm("Delete your entire discovery history?");

        if (!confirmed) return;

        history = [];

    } else if (currentView === "favorites") {

        const confirmed = confirm("Remove all your saved favourites?");

        if (!confirmed) return;

        favorites = [];

    }

    saveData();
    renderCollection();
    updateFavoriteButton();

    showToast("Collection cleared.");
});


/* 16. SEARCH */

const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

function performSearch() {

    const query = searchInput.value.trim().toLowerCase();

    searchResults.replaceChildren();

    if (!query) {
        showToast("Enter something to search.");
        return;
    }

    const allItems = Object.entries(content).flatMap(
        ([category, items]) =>
            items.map(item => ({
                id: category + "-" + item[0],
                category: category,
                text: item[0],
                emoji: item[1],
                time: Date.now()
            }))
    );

    const matches = allItems.filter(item =>
        item.text.toLowerCase().includes(query) ||
        categoryInfo[item.category].title.toLowerCase().includes(query)
    );

    if (matches.length === 0) {

        const empty = document.createElement("div");

        empty.className = "empty-state";

        empty.textContent = "No matching discoveries found.";

        searchResults.appendChild(empty);

        return;
    }

    matches.forEach((item, index) => {

        searchResults.appendChild(
            createContentCard(item, index)
        );

    });

    showToast(matches.length + " result(s) found.");

}

// Search results have their own click handling.
searchResults.addEventListener("click", event => {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const query = searchInput.value.trim().toLowerCase();

    const allItems = Object.entries(content).flatMap(
        ([category, items]) =>
            items.map(item => ({
                id: category + "-" + item[0],
                category: category,
                text: item[0],
                emoji: item[1],
                time: Date.now()
            }))
    );

    const matches = allItems.filter(item =>
        item.text.toLowerCase().includes(query) ||
        categoryInfo[item.category].title.toLowerCase().includes(query)
    );

    const item = matches[Number(button.dataset.index)];

    if (!item) return;

    if (button.dataset.action === "copy") {

        copyText(item.text);

    } else if (button.dataset.action === "favorite") {

        if (isFavorite(item)) {
            favorites = favorites.filter(f => f.id !== item.id);
            showToast("Removed from favourites.");
        } else {
            favorites.unshift(item);
            showToast("❤️ Added to favourites!");
        }

        saveData();

        performSearch();

    } else if (button.dataset.action === "view") {

        currentItem = item;
        currentCategory = item.category;

        history.unshift(item);
        history = history.slice(0, 100);

        saveData();
        displayResult(item);
        openView("home");

    }

});

document.getElementById("search-btn").addEventListener("click", performSearch);

searchInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        performSearch();
    }

});


/* 17. DARK AND LIGHT MODE */

const themeButton = document.getElementById("theme-btn");

function applyTheme(theme) {

    document.body.classList.toggle("light", theme === "light");

    themeButton.textContent =
        theme === "light" ? "🌙" : "☀️";

    localStorage.setItem("ru_theme", theme);
}

const savedTheme = localStorage.getItem("ru_theme") || "dark";

applyTheme(savedTheme);

themeButton.addEventListener("click", () => {

    const newTheme =
        document.body.classList.contains("light") ? "dark" : "light";

    applyTheme(newTheme);

    showToast(newTheme === "light"
        ? "☀️ Light mode enabled."
        : "🌙 Dark mode enabled."
    );

});


/* 18. INITIALIZE APPLICATION */

function initializeApp() {

    // Start with a random discovery
    generateRandom("facts");

    openView("home");

    console.log("🌌 Random Universe v1.0 is ready!");

}

initializeApp();
/* ==========================================
   WIKIPEDIA LIVE DISCOVERY API
========================================== */

const wikiButton = document.getElementById("wiki-btn");
const wikiTitle = document.getElementById("wiki-title");
const wikiDescription = document.getElementById("wiki-description");
const wikiLink = document.getElementById("wiki-link");

async function discoverOnline() {

    wikiButton.disabled = true;
    wikiButton.textContent = "⏳ Discovering...";
    wikiTitle.textContent = "Searching the universe...";
    wikiDescription.textContent = "Fetching a random Wikipedia article.";

    wikiLink.classList.add("hidden");

    try {

        const response = await fetch(
            "https://en.wikipedia.org/api/rest_v1/page/random/summary"
        );

        if (!response.ok) {
            throw new Error("Wikipedia API request failed.");
        }

        const data = await response.json();

        if (!data.title || !data.extract || !data.content_urls?.desktop?.page) {
            throw new Error("Article information was incomplete.");
        }

        wikiTitle.textContent = data.title;
        wikiDescription.textContent = data.extract;

        wikiLink.href = data.content_urls.desktop.page;
        wikiLink.classList.remove("hidden");

        showToast("🌍 New online discovery found!");

    } catch (error) {

        console.error("Wikipedia API error:", error);

        wikiTitle.textContent = "Discovery unavailable";

        wikiDescription.textContent =
            "We couldn't connect to Wikipedia. Check your internet connection and try again.";

        showToast("Unable to retrieve online content.");

    } finally {

        wikiButton.disabled = false;
        wikiButton.textContent = "🌐 Discover Online";

    }
}

wikiButton.addEventListener("click", discoverOnline);
