# Juego: 3 en raya (Tic-Tac-Toe)

## Descripción general
Este código permite realizar una partida clásica del juego "3 en raya": dos jugadores (X y O) se alternan colocando sus simbolos en una cuadrícula 3x3 hasta que uno consigue 3 en línea de forma horizontal, vertical o diagonal. En caso de que se agoten las casillas se termina el juego en empate.

## Estructura del código
- Estado del tablero: representación lineal o matricial (p. ej. array de 9 celdas) que almacena el valor de cada casilla (vacía, 'X' o 'O').
- Turno y control de juego: variable que indica el jugador activo y lógica para alternar turnos tras movimientos válidos.
- Validación de movimientos: comprobación de que la casilla seleccionada está libre antes de aplicar un movimiento.
- Detección de vencedor/empate: comprobación contra las combinaciones ganadoras predefinidas (filas, columnas, diagonales) y detección de tablero lleno.
- Interfaz / Entrada: funciones o manejadores para recibir la acción del jugador (clic, toque o entrada por teclado) y actualizar la vista.
- Renderizado / Salida: actualización visual del tablero, indicador de turno y mensaje final (victoria/empate).
- Lógica de IA (opcional): algoritmo para movimientos automáticos (ej. heurística simple o Minimax) si se soporta juego contra la máquina.
- Gestión de reinicio y estado persistente (opcional): función para reiniciar la partida y, si aplica, guardar resultados o estadísticas.

## Diseño y extensibilidad
- Separación clara entre lógica de juego (estado, reglas, detección de fin) y presentación (renderizado, eventos) para facilitar pruebas unitarias y cambios en la UI.
- API mínima: funciones para inicializar el juego, realizar un movimiento, obtener el estado actual y reiniciar la partida.

## Notas
- El código asume reglas estándar; adaptar fácilmente para variantes (tableros mayores, objetivo de N en raya) cambiando la representación y las combinaciones ganadoras.
