function pokemonTemplate(pokemons) {
    return `
        <li class="pokemon-card">
            <span>#${pokemons.id}</span>
            <h2>${pokemons.name}</h2>

            <img src="${pokemons.sprites.front_default}"
                 alt="${pokemons.name}">

            <p>Typ: ${pokemons.types[0].type.name}</p>
            <p>HP: ${pokemons.stats[0].base_stat}</p>
            <p>Attack: ${pokemons.stats[1].base_stat}</p>
            <p>Defense: ${pokemons.stats[2].base_stat}</p>
        </li>
    `;
}
