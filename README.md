### 1. ¿Qué ocurre en cada caso presentado anteriormente con los operadores y porqué JS me permite esto? 

JavaScript, tiene un sistema definido para manejar operaciones matemáticas y de asignación, conocido como precedencia y asociatividad de operadores. Esto es lo que explica el comportamiento en cada caso:

#### Precedencia de Operadores

La precedencia determina qué operación se realiza primero cuando hay varias en una misma línea.

*   **Paréntesis `()`:** Tienen la máxima prioridad. En la expresión `(3 + 7) * 10`, la suma dentro del paréntesis se resuelve primero (10), y luego se multiplica por 10, dando como resultado `100`.
  

*   **Multiplicación `*` vs. Suma `+`:** La multiplicación tiene mayor precedencia que la suma. Por eso, en `3 + 7 * 10`, JavaScript primero calcula `7 * 10` (70) y luego le suma 3, resultando en `73`.
   

*   **Exponenciación `**`:** Este operador tiene una alta precedencia y una asociatividad de derecha a izquierda. En `2 ** 3 ** 2`, primero se evalúa `3 ** 2` (que es 9) y luego se calcula `2 ** 9`, dando `512`.

#### Operadores de Asignación e Incremento

*   **Asignación (`=`):** Tiene una de las precedencias más bajas. En `let x = y + z`, siempre se resolverá primero la operación de la derecha (`y + z`) y el resultado final se asignará a la variable de la izquierda (`x`).
  
*   **Incremento/Decremento (`++`, `--`):** Su comportamiento depende de si son prefijos o sufijos.
  
    *   **Prefijo (`++variable`):** Primero incrementa el valor de la variable y luego devuelve el nuevo valor.
  
    *   **Sufijo (`variable++`):** Primero devuelve el valor *actual* de la variable y después la incrementa.

**¿Por qué lo permite JavaScript?**
JavaScript permite estos comportamientos porque sigue estándares de programación establecidos (como los definidos por ECMA). Este sistema de precedencia es fundamental y consistente en la mayoría de los lenguajes (C++, Java, Python, etc.), lo que permite a los desarrolladores escribir código matemático complejo de manera predecible y universalmente entendida.

---
### 2. ¿El comportamiento de los flujos de control es similar a otros lenguajes y ambientes de desarrollo? (Página 9)

Sí, el comportamiento es prácticamente idéntico.



*   **`if / else if / else`:** La lógica de ejecutar un bloque de código si una condición es verdadera (`true`) y otro si es falsa (`false`) es universal. La capacidad de encadenar múltiples condiciones con `else if` es una característica estándar que se encuentra en lenguajes como Java, C#, Python, y C++.

*   **`switch`:** La estructura `switch` de JavaScript, que permite evaluar una variable contra una serie de valores (`case`), es heredada directamente de la sintaxis de C. El uso de `break` para evitar que la ejecución "caiga" al siguiente caso (`fall-through`) y la cláusula `default` para manejar casos no coincidentes son comportamientos idénticos en C++, Java y C#.

*   **Bucles (`for`, `while`):**
    *   El bucle `for` con su sintaxis `for (inicialización; condición; incremento)` es el bucle contado más común y reconocible en la programación.
    *   El bucle `while`, que se ejecuta mientras una condición sea verdadera, es igualmente fundamental y funciona de la misma manera en casi todos los lenguajes.
