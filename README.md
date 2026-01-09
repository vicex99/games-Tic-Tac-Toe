# 3 en raya (Tic-Tac-Toe)

3 en raya (Tic‑Tac‑Toe) es un juego para dos jugadores que se turnan para marcar casillas en una cuadrícula 3×3 con X u O. El objetivo es alinear tres marcas propias en horizontal, vertical o diagonal antes que el oponente. Si las nueve casillas se rellenan sin una alineación ganadora, el resultado es empate.

## Funcionalidades del juego

- **init** : Vincula elementos de la interfaz (casillas, botón de reinicio, indicador de jugador) y registra los manejadores.
- **handleCellClick** : Lee el indicador de jugador y marca la casilla seleccionada; inicia la comprobación del estado.
- **checkState** : Detecta ganador o empate y gestiona cambio de turno o reinicio según resultado.
- **CheckCombinations** : Revisa filas, columnas y diagonales en tablero 3x3 y devuelve las tres celdas ganadoras cuando hay victoria.
- **isLast** : Comprueba si el tablero está completo; en empate notifica y solicita reinicio.
- **changeTurn** : Alterna el indicador de jugador entre las dos marcas.
- **resetGame** : Limpia marcas y clases de las casillas y restablece el indicador inicial.
- **Gestión de manejadores y exposición de API** : Los manejadores se registran al cargar; recomendable exponer una API (inicializar, mover, obtener estado, reiniciar) para separar lógica y presentación y facilitar pruebas.

