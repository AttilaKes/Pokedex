function pokemonTemplate(pokemons) {
    return `
        <li class="pokemon-card ${pokemons.types[0].type.name}">
            <span>#${pokemons.id}</span>
            <h2>${pokemons.name}</h2>

            <img src="${pokemons.sprites.front_default}"
                 alt="${pokemons.name}">

            <p>Typ: ${getPokemonTypes(pokemons)}</p>
            <p>HP: ${pokemons.stats[0].base_stat}</p>
            <p>Attack: ${pokemons.stats[1].base_stat}</p>
            <p>Defense: ${pokemons.stats[2].base_stat}</p>
        </li>
    `;
}

function getPokemonTypes(pokemons) {
    let types = "";

    for (let i = 0; i < pokemons.types.length; i++) {
        types += pokemons.types[i].type.name + " ";
    }

    return types;
}
