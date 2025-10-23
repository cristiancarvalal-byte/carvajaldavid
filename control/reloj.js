const relojElement = document.getElementById('reloj');

function actualizarReloj() {
    const fechaActual = new Date();
    const horas = fechaActual.getHours().toString().padStart(2, '0');
    const minutos = fechaActual.getMinutes().toString().padStart(2, '0');
    const segundos = fechaActual.getSeconds().toString().padStart(2, '0');

    const horaActual = '${horas}:${minutos}:${segundos}';
    relojElement.textContent = horaActual;
}

setInterval(actualizarReloj, 1000);
actualizarReloj();