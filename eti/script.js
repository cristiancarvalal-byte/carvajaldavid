const preguntaElement = document.getElementById('pregunta');
const respuesta1Element = document.getElementById('respuesta1');
const respuesta2Element = document.getElementById('respuesta2');
const respuesta3Element = document.getElementById('respuesta3');
const respuesta4Element = document.getElementById('respuesta4');
const resultadoElement = document.getElementById('resultado');

const preguntas = [{
        pregunta: '¿Cuál es la capital de Francia?',
        respuestas: ['París', 'Londres', 'Berlín', 'Madrid'],
        respuestaCorrecta: 0
    },
    {
        pregunta: '¿Cuál es el planeta más grande del sistema solar?',
        respuestas: ['Tierra', 'Saturno', 'Júpiter', 'Urano'],
        respuestaCorrecta: 2
    },
    {
        pregunta: '¿Quién escribió "Don Quijote"?',
        respuestas: ['Miguel de Cervantes', 'William Shakespeare', 'Gabriel García Márquez', 'Jorge Luis Borges'],
        respuestaCorrecta: 0
    }
];

let preguntaActual = 0;

function mostrarPregunta() {
    const pregunta = preguntas[preguntaActual];
    preguntaElement.textContent = pregunta.pregunta;
    respuesta1Element.textContent = pregunta.respuestas[0];
    respuesta2Element.textContent = pregunta.respuestas[1];
    respuesta3Element.textContent = pregunta.respuestas[2];
    respuesta4Element.textContent = pregunta.respuestas[3];
}

function verificarRespuesta(indice) {
    const pregunta = preguntas[preguntaActual];
    if (indice === pregunta.respuestaCorrecta) {
        resultadoElement.textContent = '¡Correcto!';
    } else {
        resultadoElement.textContent = 'Incorrecto. La respuesta correcta era ${pregunta.respuestas[pregunta.respuestaCorrecta]}';
    }
    preguntaActual++;
    if (preguntaActual < preguntas.length) {
        setTimeout(() => {
            resultadoElement.textContent = '';
            mostrarPregunta();
        }, 2000);
    } else {
        resultadoElement.textContent = 'Juego terminado';
        respuesta1Element.disabled = true;
        respuesta2Element.disabled = true;
        respuesta3Element.disabled = true;
        respuesta4Element.disabled = true;
    }
}

respuesta1Element.addEventListener('click', () => verificarRespuesta(0));
respuesta2Element.addEventListener('click', () => verificarRespuesta(1));
respuesta3Element.addEventListener('click', () => verificarRespuesta(2));
respuesta4Element.addEventListener('click', () => verificarRespuesta(3));

mostrarPregunta();