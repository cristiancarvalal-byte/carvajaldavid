const pistaCanvas = document.getElementById('pista');
const ctx = pistaCanvas.getContext('2d');
const puntuacionElement = document.getElementById('puntuacion');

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
    ],
    obstaculos: [
        { x: 300, y: 100, ancho: 50, alto: 50 },
        { x: 500, y: 300, ancho: 50, alto: 50 }
    ]
};

// Configuración de otros carros
const otrosCarros = [
    { x: 200, y: 300, ancho: 50, alto: 50, velocidad: 3 },
    { x: 400, y: 100, ancho: 50, alto: 50, velocidad: 4 }
];

// Puntuación
let puntuacion = 0;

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

    pista.obstaculos.forEach(obstaculo => {
        ctx.fillStyle = 'gray';
        ctx.fillRect(obstaculo.x, obstaculo.y, obstaculo.ancho, obstaculo.alto);
    });
}

// Función para dibujar otros carros
function dibujarOtrosCarros() {
    otrosCarros.forEach(otroCarro => {
        ctx.fillStyle = 'blue';
        ctx.fillRect(otroCarro.x, otroCarro.y, otroCarro.ancho, otroCarro.alto);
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

    // Colisión con obstáculos
    pista.obstaculos.forEach(obstaculo => {
        if (carro.x + carro.ancho > obstaculo.x &&
            carro.x < obstaculo.x + obstaculo.ancho &&
            carro.y + carro.alto > obstaculo.y &&
            carro.y < obstaculo.y + obstaculo.alto) {
            // Reiniciar el carro
            carro.x = 100;
            carro.y = 100;
            puntuacion -= 10;
            puntuacionElement.textContent = ' Puntuación: ${puntuacion}';
        }
    });

    // Colisión con otros carros
    otrosCarros.forEach(otroCarro => {
        if (carro.x + carro.ancho > otroCarro.x &&
            carro.x < otroCarro.x + otroCarro.ancho &&
            carro.y + carro.alto > otroCarro.y &&
            carro.y < otroCarro.y + otroCarro.alto) {
            // Reiniciar el carro
            carro.x = 100;
            carro.y = 100;
            puntuacion -= 10;
            puntuacionElement.textContent = 'Puntuación: ${puntuacion}';
        }
    });

    puntuacion++;
    puntuacionElement.textContent = 'Puntuación: ${puntuacion}';
}

// Función para actualizar la posición de otros carros
function actualizarOtrosCarros() {
    otrosCarros.forEach(otroCarro => {
        otroCarro.x += otroCarro.velocidad;

        if (otroCarro.x > pista.ancho) {
            otroCarro.x = -otroCarro.ancho;
        }
    });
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
    dibujarOtrosCarros();
    actualizarCarro();
    actualizarOtrosCarros();

    requestAnimationFrame(buclePrincipal);
}

buclePrincipal();