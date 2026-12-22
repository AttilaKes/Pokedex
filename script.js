let data;
let pokemonDetails = [];

async function init() {
    data = await getData();
    console.log(data);

    await loadPokemonDetails();

    pokemonDetails = await getPokemonDetails(data.results[0].url);
    console.log(pokemonDetails);

    renderPokemon();

    console.log(pokemonDetails.id);
    console.log(pokemonDetails.name);
    console.log(pokemonDetails.sprites.front_default);
    console.log(pokemonDetails.types);
    console.log(pokemonDetails.stats[0].base_stat);
    console.log(pokemonDetails.stats[1].base_stat);
    console.log(pokemonDetails.stats[2].base_stat);
}

async function getData() {
    let response;
    let responseData;

    try {
        response = await fetch(
            "https://pokeapi.co/api/v2/pokemon?limit=20&offset=0",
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

function renderPokemon() {
    let pokemons = document.getElementById("pokemon-container");
    pokemons.innerHTML = "";

    for (let i = 0; i < pokemonDetails.length; i++) {
        pokemons.innerHTML += pokemonTemplate(pokemonDetails[i]);
    }
}
