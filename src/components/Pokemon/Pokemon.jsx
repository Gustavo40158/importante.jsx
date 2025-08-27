import { useEffect, useState } from "react";
import "./Pokemon.css"

export default function loadPokemons() {
    const [pokemons, setPokemons] = useState([]);

    async function loadPokemons() {
        const resposta = await fetch("https:pokeapi.co/api/v2/pokemon?limit=1000");
        const dados = await resposta.json();
        setPokemons(dados.results);
    }

    useEffect(() => {
        loadPokemons();
    }, []);

    return (
        <div className="pokemon_card">
            <h1>TIPOS DE POKEMONS (1000)</h1>
            <ul>
                {pokemons.map((pokemons, index) => (
                    <li key={pokemons.id}>{pokemons.name}
                    
                    <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`} alt={pokemons.name} />
                    </li>
                ))}
            </ul>
        </div>
    );
}