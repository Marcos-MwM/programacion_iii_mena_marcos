let personajes = [
    { id: 1, nombre: "Rick", dimension: "C-137", energia: 90 },
    { id: 2, nombre: "Morty", dimension: "C-131", energia: 55 },
    { id: 3, nombre: "Summer", dimension: "C-131", energia: 75 }
];

let siguienteId = 4;
let idEditando = null;

const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const dimension = document.getElementById("dimension");
const energia = document.getElementById("energia");
const agregar = document.getElementById("agregar");
const cancelar = document.getElementById("cancelar");
const avisos = document.getElementById("avisos");
const buscador = document.getElementById("buscador");
const tablaCuerpo = document.getElementById("tablaCuerpo");

const totalPersonajes = document.getElementById("totalPersonajes");
const totalListo = document.getElementById("totalListo");
const totalRecuperando = document.getElementById("totalRecuperando");
const totalEstadoNoDisp = document.getElementById("totalEstadoNoDisp");

function mostrarAviso(texto) {
    avisos.textContent = texto;
}

function clasificar(valor) {
    if (valor >= 80) {
        return { texto: "Listo", clase: "listo" };
    } else if (valor >= 50) {
        return { texto: "En recuperación", clase: "recuperacion" };
    } else {
        return { texto: "No disponible", clase: "no-disponible" };
    }
}

function actualizarResumen() {
    let listos = 0;
    let recuperando = 0;
    let noDisponibles = 0;

    for (let i = 0; i < personajes.length; i++) {
        const valorEnergia = personajes[i].energia;

        if (valorEnergia >= 80) {
            listos++;
        } else if (valorEnergia >= 50) {
            recuperando++;
        } else {
            noDisponibles++;
        }
    }

    totalPersonajes.textContent = personajes.length;
    totalListo.textContent = listos;
    totalRecuperando.textContent = recuperando;
    totalEstadoNoDisp.textContent = noDisponibles;
}

function mostrarPersonajes() {
    tablaCuerpo.replaceChildren();
    const busqueda = buscador.value.trim().toLowerCase();

    for (let i = 0; i < personajes.length; i++) {
        const personaje = personajes[i];

        if (!personaje.nombre.toLowerCase().includes(busqueda)) {
            continue;
        }

        const estado = clasificar(personaje.energia);
        const fila = document.createElement("tr");

        const datos = [
            personaje.id,
            personaje.nombre,
            personaje.dimension,
            personaje.energia,
            estado.texto
        ];

        for (let j = 0; j < datos.length; j++) {
            const celda = document.createElement("td");
            celda.textContent = datos[j];
            if (j === 4) {
                celda.classList.add(estado.clase);
            }
            fila.appendChild(celda);
        }

        const celdaAcciones = document.createElement("td");

        const btnEditar = document.createElement("button");
        btnEditar.type = "button";
        btnEditar.textContent = "Editar";
        btnEditar.addEventListener("click", function () {
            editarPersonaje(personaje.id);
        });

        const btnEliminar = document.createElement("button");
        btnEliminar.type = "button";
        btnEliminar.textContent = "Eliminar";
        btnEliminar.addEventListener("click", function () {
            eliminarPersonaje(personaje.id);
        });

        celdaAcciones.appendChild(btnEditar);
        celdaAcciones.appendChild(btnEliminar);
        fila.appendChild(celdaAcciones);

        tablaCuerpo.appendChild(fila);
    }

    actualizarResumen();
}

function limpiarFormulario() {
    idEditando = null;
    agregar.textContent = "Agregar personaje";
    cancelar.hidden = true;
    formulario.reset();
}

function editarPersonaje(id) {
    const personaje = personajes.find(function (p) {
        return p.id === id;
    });

    nombre.value = personaje.nombre;
    dimension.value = personaje.dimension;
    energia.value = personaje.energia;

    idEditando = personaje.id;
    agregar.textContent = "Guardar cambios";
    cancelar.hidden = false;
    nombre.focus();
}

function eliminarPersonaje(id) {
    const confirmar = confirm("¿Seguro que deseas eliminar este personaje?");
    if (!confirmar) {
        return;
    }

    personajes = personajes.filter(function (p) {
        return p.id !== id;
    });

    if (idEditando === id) {
        limpiarFormulario();
    }

    mostrarAviso("Personaje eliminado.", false);
    mostrarPersonajes();
}

function validar(nombreTexto, dimensionTexto, energiaTexto) {
    if (nombreTexto === "" || dimensionTexto === "") {
        return "Nombre y dimensión son obligatorios.";
    }
    if (energiaTexto === "") {
        return "La energía es obligatoria.";
    }
    const valor = Number(energiaTexto);
    if (!Number.isInteger(valor) || valor < 0 || valor > 100) {
        return "La energía debe ser un entero de 0 a 100.";
    }
    return "";
}

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombrePersonaje = nombre.value.trim();
    const dimensionPersonaje = dimension.value;
    const energiaTexto = energia.value.trim();

    const error = validar(nombrePersonaje, dimensionPersonaje, energiaTexto);
    mostrarAviso(error);

    const energiaPersonaje = Number(energiaTexto);

    if (idEditando === null) {
        personajes.push({
            id: siguienteId,
            nombre: nombrePersonaje,
            dimension: dimensionPersonaje,
            energia: energiaPersonaje
        });
        siguienteId++;
        mostrarAviso("Personaje agregado.", false);
    } else {
        const personaje = personajes.find(function (p) {
            return p.id === idEditando;
        });
        personaje.nombre = nombrePersonaje;
        personaje.dimension = dimensionPersonaje;
        personaje.energia = energiaPersonaje;
        mostrarAviso("Cambios guardados.", false);
    }

    limpiarFormulario();
    mostrarPersonajes();
});

cancelar.addEventListener("click", function () {
    limpiarFormulario();
    mostrarAviso("Edición cancelada.", false);
});

buscador.addEventListener("input", mostrarPersonajes);

mostrarPersonajes();