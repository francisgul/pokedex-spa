# Pokédex SPA

Una aplicación de página única (SPA) interactiva con la estética visual de una Pokédex física clásica. Permite buscar información detallada de distintas criaturas, registrar entrenadores y gestionar un listado de favoritos persistente en el navegador.

## Características Principales

*   **Arquitectura Modular:** Construida completamente en React mediante componentes independientes y reutilizables.
*   **Consumo Asíncrono Local:** Debido a inestabilidades técnicas, bloqueos de conexión y restricciones de acceso con las APIs públicas externas evaluadas, se optó por simular el entorno de red de forma óptima mediante un archivo local estructurado en formato JSON. Los datos se consultan de manera asíncrona utilizando funciones async/await y la API nativa fetch hacia este archivo, garantizando la estabilidad absoluta de la aplicación.
*   **Filtros Inteligentes:** Optimización de rendimiento con useMemo para segmentar tus favoritos por tipos elementales sin recargas innecesarias de la interfaz.
*   **Persistencia Local:** Guarda tu lista de favoritos en localStorage y tu nombre de entrenador a través de cookies seguras por 7 días.

## Guía de Pokémon Registrados en la Base de Datos

Para probar el buscador de la Pokédex, puedes ingresar cualquiera de los siguientes **15 nombres disponibles** (escríbelos exactamente en minúsculas en la barra de búsqueda):

*   bulbasaur
*   charmander
*   charizard
*   squirtle
*   pikachu
*   jigglypuff
*   meowth
*   alakazam
*   gengar
*   eevee
*   snorlax
*   dragonite
*   mewtwo
*   tyranitar
*   lucario

## Instalación y Ejecución Local

Se debe de seguir estos pasos en la terminal para clonar el proyecto y levantar el entorno de desarrollo:

# 1. Instalar las dependencias del proyecto
npm install

# 2. Iniciar el servidor local de Vite
npm run dev
