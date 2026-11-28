// API Card
// API Name: Rick and Morty API
// Base URL: https://rickandmortyapi.com/api
// Endpoint used: /character?name=rick
// HTTP method: GET
// Status code seen: 200
// Fields used: results[].id, results[].name, results[].status, results[].species, results[].image

interface Character {
    id: number;
    name: string;
    status: string;
    species: string;
    image: string;
}

interface CharacterResponse {
    results: Character[];
}

class HTTPError extends Error {
    constructor(public status: number, public details: unknown) {
        super(`HTTP ${status}`);
    }
}

// Generic helper - works with any type T
async function getJSON<T>(url: string): Promise<T> {
    // Create an AbortController for the request timeout
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000); // 5000 ms

    try {
        const response = await fetch(url, { signal: controller.signal });

        // fetch() does NOT reject on 404/500 - we must check ok!
        if(!response.ok) {
            const details: unknown = await response.json().catch(() => null);
            throw new HTTPError(response.status, details);
        }

        return await response.json() as T;
        
    } finally {
        clearTimeout(timer);
    }
}

const statusEl = document.getElementById("status") as HTMLParagraphElement;
const resultsEl = document.getElementById("results") as HTMLDivElement;

// Display the current status message (Loading / Loaded / No results / Error)
function setStatus(text: string): void {
    statusEl.textContent = text;
}

// Create a DOM card for one result item
// IMPORTANT: use createElement + textContent, NOT innerHTML with API data
function createCard(item: Character): HTMLElement {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.id = String(item.id);

    const title = document.createElement("h3");
    title.textContent = item.name;

    const detail = document.createElement("p");
    detail.textContent = `Specie: ${item.species} | Stare: ${item.status}`;

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;
    image.loading = "lazy";

    card.appendChild(title);
    card.appendChild(detail);
    card.appendChild(image);
    return card;
}

// Render an array of items into the results area
function render(items: Character[]): void {
    resultsEl.innerHTML = ""; // OK: clearing our own container

    if(items.length === 0) {
        setStatus("Nu s-au găsit rezultate.");
        return;
    }
    
    items.forEach(item => resultsEl.appendChild(createCard(item)));
    setStatus(`Rezultate încărcate: ${items.length}.`);
}

const searchForm = document.getElementById("searchForm") as HTMLFormElement;
const queryInput = document.getElementById("queryInput") as HTMLInputElement;
const searchBtn = document.getElementById("searchBtn") as HTMLButtonElement;

// Build the request URL with the search parameter
function buildURL(query: string): string {
    const BASE_URL = "https://rickandmortyapi.com/api/character";
    return `${BASE_URL}?name=${encodeURIComponent(query)}`;
}

async function search(): Promise<void> {
    const query = queryInput.value.trim();

    if(!query) {
        setStatus("Introdu un nume de personaj.");
        return;
    }

    // Disable the button while the request is in progress
    searchBtn.disabled = true;
    setStatus("Se încarcă...");
    resultsEl.innerHTML = "";

    try {
        const data = await getJSON<CharacterResponse>(buildURL(query));
        const items: Character[] = data.results; // extract the array from the response
        render(items);

        // Save the last search term (Step 8)
        localStorage.setItem("lastQuery", query);

    } catch (err: unknown) {
        // This API uses 404 with this specific message for an empty search.
        if (err instanceof HTTPError && err.status === 404 &&
            typeof err.details === "object" && err.details !== null &&
            "error" in err.details && err.details.error === "There is nothing here") {
            render([]);
            return;
        }
        const msg = err instanceof Error ? err.message : "Eroare necunoscută";
        setStatus(`Încărcarea a eșuat: ${msg}`);

    } finally {
        searchBtn.disabled = false; // re-enable the button
    }
}

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    search();
});

// On page load, restore the previously saved search query
window.addEventListener("DOMContentLoaded", () => {
    const lastQuery = localStorage.getItem("lastQuery");
    if(lastQuery) {
        queryInput.value = lastQuery;
        // Optional: trigger the search automatically
        // search();
    }
});
