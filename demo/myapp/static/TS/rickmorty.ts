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

// Generic helper - works with any type T
async function getJSON<T>(url: string): Promise<T> {
    // Create an AbortController for the request timeout
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000); // 5000 ms

    try {
        const response = await fetch(url, { signal: controller.signal });

        // fetch() does NOT reject on 404/500 - we must check ok!
        if(!response.ok) 
            throw new Error(`HTTP ${response.status}`);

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
