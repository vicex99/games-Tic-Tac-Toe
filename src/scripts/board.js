
const buttons = document.querySelectorAll('div.cell');
const resetButton = document.querySelector('#reset');
const playerElement = document.querySelector('#player');
var PlayerName = playerElement?.textContent ?? 'A';

// Maneja los clics en cada botón.
export const listeners = buttons.forEach((button) => {
    button.addEventListener('click', () => {
        PlayerName = playerElement?.textContent ?? 'A';
        button.textContent = PlayerName;

        checkWin();
        changeTurn();
    });
});


resetButton?.addEventListener('click', () => {
    resetGame();
});


// funciones auxiliares

// Función para cambiar el turno (actualmente solo para 'X').
function changeTurn() {
    if (PlayerName === 'X') {
        if (playerElement) playerElement.textContent = 'O';
    } else {
        if (playerElement) playerElement.textContent = 'X';
    }
}


// Función para verificar si hay un ganador.
function checkWin() {
    const winCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        [0, 4, 8],
        [2, 4, 6]
];

    winCombinations.forEach((combination) => {
        const [a, b, c] = combination;
        if (
            buttons[a].textContent === PlayerName &&
            buttons[b].textContent === PlayerName &&
            buttons[c].textContent === PlayerName
        ) {
            buttons[a].classList.add('bg-green-500');
            buttons[b].classList.add('bg-green-500');
            buttons[c].classList.add('bg-green-500');

        setTimeout(() => {
            alert('¡Has ganado ' + PlayerName + '!');
        }, 0);

            return;
        }
    });


}

function resetGame() {
    buttons.forEach((button) => {
        button.textContent = '';
        button.classList.remove('bg-green-500');
    });
    if (playerElement) playerElement.textContent = 'X';
};