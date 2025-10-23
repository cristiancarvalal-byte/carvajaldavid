const horaElement = document.getElementById('hora');
const fechaElement = document.getElementById('fecha');

function actualizarReloj() {
    const fechaActual = new Date();
    const hora = fechaActual.toLocaleTimeString();
    const fecha = fechaActual.toLocaleDateString();

    horaElement.textContent = hora;
    fechaElement.textContent = fecha;
}

setInterval(actualizarReloj, 1000);
actualizarReloj();