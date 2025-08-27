import { useEffect, useState } from "react";

import "./ListaUsuarios.css"
import loadPokemons from "../Pokemon/Pokemon";

export default function ListaUsuarios() {
    const [usuarios, setUsuarios] = useState([]);



    useEffect(() => {
        async function buscarUsuarios() {
            const resposta = await fetch("https://api.github.com/users");
            const data = await resposta.json();
            setUsuarios(data.results);
        }

        loadPokemons()
    }, []);

    return (
        <div className="pokemon container">
            {usuarios.map(usuario => (
                <li key={usuario.id}>{usuario.login}</li>
            ))}
        </div >
        
    );
}
