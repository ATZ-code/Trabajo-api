const contenedor = document.getElementById("contenedor");
const buscador = document.getElementById("buscador");
const loader = document.getElementById("loader");
const mensajeError = document.getElementById("mensajeError");

const API_URL = "https://rickandmortyapi.com/api/character";

async function obtenerPersonajes(nombre = "") {
    try {
        loader.style.display = "block";
        mensajeError.textContent = "";
        contenedor.innerHTML = "";

        const respuesta = await fetch(`${API_URL}?name=${nombre}`);
        
        if (!respuesta.ok) {
            throw new Error("No se encontraron personajes");
        }

        const data = await respuesta.json();

        data.results.forEach(personaje => {
            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <img src="${personaje.image}" alt="${personaje.name}">
                <h3>${personaje.name}</h3>
                <p><strong>Estado:</strong> ${personaje.status}</p>
                <p><strong>Especie:</strong> ${personaje.species}</p>
            `;

            contenedor.appendChild(card);
        });

    } catch (error) {
        mensajeError.textContent = error.message;
    } finally {
        loader.style.display = "none";
    }
}

buscador.addEventListener("input", (e) => {
    obtenerPersonajes(e.target.value);
});

obtenerPersonajes();