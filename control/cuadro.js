const abrirCuadroButton = document.getElementById('abrir-cuadro');
const cerrarCuadroButton = document.getElementById('cerrar-cuadro');
const cuadro = document.getElementById('cuadro');

abrirCuadroButton.addEventListener('click', () => {
    cuadro.style.display = 'block';
});

cerrarCuadroButton.addEventListener('click', () => {
    cuadro.style.display = 'none';
});