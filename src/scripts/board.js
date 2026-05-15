
// VARIABLES GLOBALES
const size = 3;

const buttons = document.querySelectorAll('div.cell');
const resetButton = document.querySelector('#reset');
const playerElement = document.querySelector('#player');
var PlayerName = playerElement?.textContent ?? 'X';

const modal = document.querySelector('#game-modal');
const modalCard = document.querySelector('#modal-card');
const modalTitle = document.querySelector('#modal-title');
const modalLabel = document.querySelector('#modal-label');
const modalBtn = document.querySelector('#modal-btn');

function showModal(result, player) {
    if (result === 'win') {
        modalCard.setAttribute('data-result', player === 'X' ? 'win-x' : 'win-o');
        modalLabel.textContent = `Jugador ${player}`;
        modalTitle.textContent = '¡Has ganado!';
    } else {
        modalCard.setAttribute('data-result', 'draw');
        modalLabel.textContent = 'Nadie gana';
        modalTitle.textContent = '¡Empate!';
    }
    modal.classList.add('visible');
}

modalBtn?.addEventListener('click', () => {
    modal.classList.remove('visible');
    resetGame();
});


// EVENTOS DEL TABLERO
export const listeners = buttons.forEach((button) => {
    button.addEventListener('click', () => {

        if (button.hasAttribute('data-played')) return;

        PlayerName = playerElement?.textContent ?? 'X';
        button.textContent = PlayerName;
        button.setAttribute('data-player', PlayerName);
        button.setAttribute('data-played', '');

        checkState();
    });
});

resetButton?.addEventListener('click', () => resetGame());


// FUNCIONES
function checkState() {

    let solution = CheckCombinations(buttons);
    if (solution !== null) {
        buttons[solution[0]].classList.add('winner');
        buttons[solution[1]].classList.add('winner');
        buttons[solution[2]].classList.add('winner');

        setTimeout(() => showModal('win', PlayerName), 600);
        return;
    }

    isLast();
    changeTurn();
}

function changeTurn() {
    if (PlayerName === 'X') {
        if (playerElement) {
            playerElement.textContent = 'O';
            playerElement.className = 'player-o';
        }
    } else {
        if (playerElement) {
            playerElement.textContent = 'X';
            playerElement.className = 'player-x';
        }
    }
}

function isLast() {
    if (Array.from(buttons).every(
        (button) => button.textContent === 'X' || button.textContent === 'O'
    )) {
        setTimeout(() => showModal('draw'), 0);
    }
}

function CheckCombinations(cells) {
    const ComprobeCell = (r, c) => cells[r * size + c].textContent;

    for (let f = 0; f < size; f++) {
        const first = ComprobeCell(f, 0);
        if (first && [...Array(size)].every((_, c) => ComprobeCell(f, c) === first)) {
            return [f * size, f * size + 1, f * size + 2];
        }
    }

    for (let c = 0; c < size; c++) {
        const first = ComprobeCell(0, c);
        if (first && [...Array(size)].every((_, r) => ComprobeCell(r, c) === first)) {
            return [c, c + 3, c + 6];
        }
    }

    let first = ComprobeCell(0, 0);
    if (first && [...Array(size)].every((_, i) => ComprobeCell(i, i) === first)) {
        return [0, 4, 8];
    }

    first = ComprobeCell(0, size - 1);
    if (first && [...Array(size)].every((_, i) => ComprobeCell(i, size - 1 - i) === first)) {
        return [2, 4, 6];
    }

    return null;
}

function resetGame() {
    buttons.forEach((button) => {
        button.textContent = '';
        button.removeAttribute('data-player');
        button.removeAttribute('data-played');
        button.classList.remove('winner');
    });
    if (playerElement) {
        playerElement.textContent = 'X';
        playerElement.className = 'player-x';
    }
}
