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
