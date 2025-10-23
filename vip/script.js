const pistaCanvas = document.getElementById('pista');
const ctx = pistaCanvas.getContext('2d');

// Configuración del carro
const carro = {
    x: 100,
    y: 100,
    ancho: 50,
    alto: 50,
    velocidad: 5,
    direccion: 0
};

// Configuración de la pista
const pista = {
    ancho: pistaCanvas.width,
    alto: pistaCanvas.height,
    curvas: [
        { x: 200, y: 200, radio: 50 },
        { x: 400, y: 400, radio: 100 }
    ]
};

// Función para dibujar el carro
function dibujarCarro() {
    ctx.fillStyle = 'red';
    ctx.fillRect(carro.x, carro.y, carro.ancho, carro.alto);
}

// Función para dibujar la pista
function dibujarPista() {
    ctx.fillStyle = 'green';
    ctx.fillRect(0, 0, pista.ancho, pista.alto);

    pista.curvas.forEach(curva => {
        ctx.beginPath();
        ctx.arc(curva.x, curva.y, curva.radio, 0, 2 * Math.PI);
        ctx.stroke();
    });
}

// Función para actualizar la posición del carro
function actualizarCarro() {
    if (carro.direccion === 0) {
        carro.x += carro.velocidad;
    } else if (carro.direccion === 1) {
        carro.y += carro.velocidad;
    } else if (carro.direccion === 2) {
        carro.x -= carro.velocidad;
    } else if (carro.direccion === 3) {
        carro.y -= carro.velocidad;
    }

    // Limitar la posición del carro a la pista
    if (carro.x < 0) {
        carro.x = 0;
    } else if (carro.x + carro.ancho > pista.ancho) {
        carro.x = pista.ancho - carro.ancho;
    }

    if (carro.y < 0) {
        carro.y = 0;
    } else if (carro.y + carro.alto > pista.alto) {
        carro.y = pista.alto - carro.alto;
    }
}

// Eventos para controlar el carro
document.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp') {
        carro.direccion = 3;
    } else if (e.key === 'ArrowDown') {
        carro.direccion = 1;
    } else if (e.key === 'ArrowLeft') {
        carro.direccion = 2;
    } else if (e.key === 'ArrowRight') {
        carro.direccion = 0;
    }
});

document.addEventListener('keyup', () => {
    carro.direccion = -1;
});

// Bucle principal
function buclePrincipal() {
    ctx.clearRect(0, 0, pista.ancho, pista.alto);

    dibujarPista();
    dibujarCarro();
    actualizarCarro();

    requestAnimationFrame(buclePrincipal);
}

buclePrincipal();