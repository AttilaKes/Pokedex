let data;
const pokemonDetails = [];

const limit = 20;
let offset = 0;

async function init() {
    data = await getData();
    await loadPokemonDetails();
    renderPokemon();

    console.log(pokemonDetails);
}

async function getData() {
    let response;
    let responseData;

    try {
        response = await fetch(
            `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
        );
        responseData = await response.json();
    } catch (error) {
        console.error("Etwas stimmt nich!");
    }
    return responseData;
}

async function getPokemonDetails(url) {
    let response = await fetch(url);
    let responseData = await response.json();

    return responseData;
}

async function loadPokemonDetails() {
    for (let i = 0; i < data.results.length; i++) {
        let pokemon = await getPokemonDetails(data.results[i].url);
        pokemonDetails.push(pokemon);
    }
}

async function loadMorePokemon() {
    offset += limit;

    data = await getData();
    await loadPokemonDetails();
    renderPokemon();
}

function renderPokemon() {
    let pokemons = document.getElementById("pokemon-container");
    pokemons.innerHTML = "";

    for (let i = 0; i < pokemonDetails.length; i++) {
        pokemons.innerHTML += pokemonTemplate(pokemonDetails[i]);
    }
}
