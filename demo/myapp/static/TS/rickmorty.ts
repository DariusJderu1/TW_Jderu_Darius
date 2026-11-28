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
