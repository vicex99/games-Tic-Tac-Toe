
// VARIABLES GLOBALES
// Inicializacion del juego
const size = 3;

// interaccion en el juego
const buttons = document.querySelectorAll('div.cell');
const resetButton = document.querySelector('#reset');
const playerElement = document.querySelector('#player');
var PlayerName = playerElement?.textContent ?? 'A';


// EVENTOS DEL TABLERO DE JUEGO
// Maneja los clics en cada boton del tablero
export const listeners = buttons.forEach((button) => {
    button.addEventListener('click', () => {

        PlayerName = playerElement?.textContent ?? 'A';
        button.textContent = PlayerName;

        checkState();
    });
});


// Maneja el clic en el boton de reinicio
resetButton?.addEventListener('click', () => resetGame());


// FUNCIONES AUXILIARES
// Funcion director de los eventos de cada turno
function checkState() {


    // Verificar si hay un ganador
    let solution = CheckCombinations(buttons);
    if (solution !== null) {
        // Indicar las posiciones ganadoras
        buttons[solution[0]].classList.add('bg-green-500');
        buttons[solution[1]].classList.add('bg-green-500');
        buttons[solution[2]].classList.add('bg-green-500');

        setTimeout(() => {
            alert('¡Has ganado ' + PlayerName + '!');
        }, 0);
    }

    // verificar si el tablero está lleno (empate)
    isLast();

    // Cambiar el turno
    changeTurn();
}
// Funcion para cambiar el turno (actualmente solo para 'X')
function changeTurn() {
    if (PlayerName === 'X') {
        if (playerElement) playerElement.textContent = 'O';
    } else {
        if (playerElement) playerElement.textContent = 'X';
    }
}

// Funcion para verificar si el tablero esta lleno
function isLast() {

    if (Array.from(buttons).every(
        (button) => button.textContent === 'X' || button.textContent === 'O'
    )) {
        setTimeout(() => {
            alert('¡Empate!');
        }, 0);

        resetGame();
    }
}

// Funcion para verificar si hay un ganador

function CheckCombinations(cells) {
    const ComprobeCell = (r, c) => cells[r * size + c].textContent;

    // FILAS
    for (let f = 0; f < size; f++) {
        const first = ComprobeCell(f, 0);
        if (first && [...Array(size)].every((_, c) => ComprobeCell(f, c) === first)) {
            return [f * size, f * size + 1, f * size + 2];
        }
    }

    // COLUMNAS
    for (let c = 0; c < size; c++) {
        const first = ComprobeCell(0, c);
        if (first && [...Array(size)].every((_, r) => ComprobeCell(r, c) === first)) {
            return [c, c + 3, c + 6];
        }
    }

    // DIAGONALES

    // Principal
    let first = ComprobeCell(0, 0);
    if (first && [...Array(size)].every((_, i) => ComprobeCell(i, i) === first)) {
        return [0, 4, 8];
    }

    // Secundaria
    first = ComprobeCell(0, size - 1);
    if (first && [...Array(size)].every((_, i) => ComprobeCell(i, size - 1 - i) === first)) {
        return [2, 4, 6];
    }

    return null;
}

// Funcion para reiniciar el juego
function resetGame() {
    buttons.forEach((button) => {
        button.textContent = '';
        button.classList.remove('bg-green-500');
    });
    if (playerElement) playerElement.textContent = 'X';
};