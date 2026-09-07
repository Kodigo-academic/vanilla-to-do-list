# To-Do List Vanilla — Refactorización SOLID y Clean Code

Fork de [Kodigo-academic/vanilla-to-do-list](https://github.com/Kodigo-academic/vanilla-to-do-list), refactorizado como parte de una actividad de principios SOLID y Clean Code. La funcionalidad de la app (agregar, completar, filtrar, eliminar tareas y guardarlas en `localStorage`) es exactamente la misma que en el original.

## Code smells y problemas encontrados en el original

- Todo estaba en un solo archivo (`main.js`), mezclando datos, lógica de negocio, DOM y persistencia (violación de SRP).
- El `TaskService` (la lógica de agregar/completar/eliminar) dependía directamente de `localStorage`, así que no se podía cambiar la forma de guardar sin reescribir esa lógica (violación de DIP).
- Se usaba `innerHTML` con el texto de la tarea sin ningún escape, lo que permite inyectar HTML/JS (riesgo de XSS).
- En cada `renderTasks()` se volvían a crear los `onclick` de cada botón, en vez de usar un solo listener.
- Uso de `==` en vez de `===`, variables globales (`tasks`, `taskId`, `currentFilter`), estilos inline mezclados con el HTML y ningún manejo de errores (por ejemplo si `localStorage` falla o el JSON guardado está corrupto).

## Estructura después de la refactorización

```
src/
  models/
    Task.js                 # Entidad Task
  services/
    TaskStorage.js           # Contrato de persistencia (abstracción)
    LocalStorageTaskStorage.js  # Implementación concreta sobre localStorage
    TaskService.js           # Lógica de negocio (agregar, completar, eliminar, filtrar, stats)
  ui/
    TaskListView.js          # Pinta la lista de tareas
    StatsView.js             # Pinta el resumen (total/completadas/activas)
    FilterView.js             # Maneja los botones de filtro
  utils/
    dom.js                    # escapeHtml
  App.js                      # Composition root: conecta el servicio con las vistas
  main.js                      # Punto de entrada, solo inicializa la app
```

## Principios SOLID aplicados

- **SRP (responsabilidad única):** cada clase hace una sola cosa. `TaskService` solo maneja la lógica de tareas, `TaskListView` solo dibuja la lista, `StatsView` solo el resumen, `FilterView` solo los filtros, `LocalStorageTaskStorage` solo la persistencia.
- **OCP (abierto/cerrado):** para agregar otra forma de guardar tareas (por ejemplo una API) basta con crear otra clase que extienda `TaskStorage`, sin tocar `TaskService`.
- **LSP (sustitución de Liskov):** cualquier clase que extienda `TaskStorage` (como `LocalStorageTaskStorage`) puede usarse donde se espera un `TaskStorage`, sin romper nada.
- **ISP (segregación de interfaces):** en vez de una sola vista que hiciera de todo, hay tres vistas pequeñas (`TaskListView`, `StatsView`, `FilterView`), cada una con solo los métodos que necesita.
- **DIP (inversión de dependencias):** `TaskService` recibe un `TaskStorage` por el constructor (inyección de dependencias) en vez de usar `localStorage` directamente. `App.js` es quien arma esas piezas.

## Mejoras de Clean Code

- Nombres más claros para clases, métodos y variables.
- Funciones pequeñas, cada una con un solo propósito.
- Se quitó código duplicado (por ejemplo, guardar + renderizar + actualizar stats se centralizó en un solo flujo).
- Se usa `escapeHtml` para evitar XSS al mostrar el texto de una tarea.
- Manejo de errores con `try/catch` al leer y guardar en `localStorage`.
- Delegación de eventos en la lista de tareas, en vez de crear un listener nuevo por cada botón en cada render.
- Se agregó `.editorconfig` para mantener un formateo consistente.

## Cómo correrlo

```bash
npm install
npm run dev
```

## Cómo se verificó que la funcionalidad no cambió

Se probó manualmente y con un script de extremo a extremo (Playwright) que agrega tareas, las marca como completadas, filtra por Activas/Completadas, elimina una tarea, valida que no se pueda agregar una tarea vacía y confirma que las tareas persisten después de recargar la página. Todo se comporta igual que en la versión original.
