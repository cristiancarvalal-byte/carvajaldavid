const nombreEquipoInput = document.getElementById('nombre-equipo');
const piloto1Select = document.getElementById('piloto1');
const piloto2Select = document.getElementById('piloto2');
const posicionSpan = document.getElementById('posicion');
const velocidadSpan = document.getElementById('velocidad');
const iniciarCarreraButton = document.getElementById('iniciar-carrera');

const pilotos = [
    { nombre: 'Piloto 1', velocidad: 100 },
    { nombre: 'Piloto 2', velocidad: 90 },
    { nombre: 'Piloto 3', velocidad: 80 }
];

pilotos.forEach(piloto => {
    const option = document.createElement('option');
    option.textContent = piloto.nombre;
    piloto1Select.appendChild(option);
    piloto2Select.appendChild(option.cloneNode(true));
});

let posicion = 1;
let velocidad = 0;

iniciarCarreraButton.addEventListener('click', () => {
    const equipo = {
        nombre: nombreEquipoInput.value,
        piloto1: piloto1Select.value,
        piloto2: piloto2Select.value
    };

    // Simulación de la carrera
    const intervalo = setInterval(() => {
        velocidad += 10;
        posicionSpan.textContent = posicion;
        velocidadSpan.textContent = velocidad;

        if (velocidad >= 300) {
            clearInterval(intervalo);
            alert('¡Carrera terminada! El equipo ${equipo.nombre} ha llegado en la posición ${posicion}');
        }
    }, 1000);
});