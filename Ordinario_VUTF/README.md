# Sistema de Gestión y Simulación de Plantilla - Real Madrid F.C.

Este proyecto consiste en una aplicación desarrollada en **TypeScript** que simula el registro, control de tácticas y mejoras dinámicas de futbolistas en el Estadio Santiago Bernabéu. El objetivo principal es demostrar la correcta integración de múltiples patrones de diseño de software orientados a objetos en un mismo ecosistema modular.

---

## Autor
* **Victor Uriel Torres Fajardo**

---

## Patrones de Diseño Implementados

El sistema integra un total de 5 patrones de diseño, divididos según su propósito:

### Patrones Base (Previos)
* **Singleton (`ClubStadium`):** Garantiza que exista una única instancia del estadio principal en todo el ciclo de vida de la aplicación, centralizando el control y registro de la plantilla de jugadores.
* **Builder (`AcademyPlayerBuilder`):** Permite la construcción paso a paso de futbolistas detallados (nombre, posición, estadísticas) mediante una interfaz fluida (*fluent API*).
* **Prototype (`FootballPlayer`):** Proporciona la capacidad de clonar futbolistas base (como canteranos promedio) para generar nuevos registros rápidamente sin inicializar objetos desde cero.

### Nuevos Patrones Incorporados
* **Strategy (Comportamiento):** Define una interfaz común para las tácticas de juego (`PlayStrategy`). Permite que un futbolista cambie su comportamiento en la cancha (por ejemplo, de una táctica *Agresiva* a una *Defensiva*) en tiempo de ejecución de forma dinámica.
* **Decorator (Estructural):** Permite añadir responsabilidades y modificaciones estadísticas a los futbolistas de manera dinámica sin alterar la clase original. Se utiliza para simular versiones especiales de jugadores (como cartas `Totty` o boosts de equipamiento) envolviendo al objeto original.

---

## Estructura del Proyecto

El código está organizado de manera modular en los siguientes archivos:

* `Player.ts`: Contiene la clase base `FootballPlayer`, la interfaz `Prototype` y la clase de construcción `AcademyPlayerBuilder`.
* `Stadium.ts`: Implementación del estadio central bajo el patrón Singleton.
* `Strategy.ts`: Definición de la interfaz de estrategias tácticas y sus implementaciones concretas (*AggressiveStrategy* y *DefensiveStrategy*).
* `Decorator.ts`: Estructura del decorador base y decoradores concretos para aplicar mejoras a los atributos de los futbolistas.
* `Main.ts`: Punto de entrada principal de la aplicación donde se ejecutan y coordinan las pruebas de todos los patrones.

---

## Ejecución del Proyecto

Para correr la simulación y verificar el comportamiento en consola, ejecuta el archivo principal utilizando tu entorno de ejecución de TypeScript (por ejemplo, con Deno o Node/ts-node):

```bash
# Ejemplo de ejecución en consola
deno --watch Main.ts