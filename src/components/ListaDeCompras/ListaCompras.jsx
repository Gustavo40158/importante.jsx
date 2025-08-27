import React, { useState } from "react"

import "./ListaUsuarios.css"

function ListaCompras() {
    const [compra, setCompra] = useState([]);
    const [ListaCompra, setListaCompra] = useState("");

    const adicionarCompra = () => {
        if (ListaCompra.trim() === "") return;
        setCompra([...compra, ListaCompra]);
        setListaCompra("");
    };

    return (
        <div>
            <h2>Lista de Compra</h2>

            <input
                type="text"
                value={ListaCompra}
                onChange={(e) => setListaCompra(e.target.value)}
                placeholder="Digite um item para a compra"
            />
            <button onClick={adicionarCompra}>Adicionar</button>
            <div className="lenght">
                <p>Número de itens: {compra.length}</p> 
                
            </div>

            <ul>
                {compra.map((compra, index) => (
                    <li key={index}>{compra}</li>
                ))}
            </ul>
        </div>
    );
}

export default ListaCompras;
