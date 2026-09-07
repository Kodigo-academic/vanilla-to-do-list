/**
 * Unica responsabilidad: manejar los botones de filtro (Todas / Activas /
 * Completadas) y marcar cual esta activo. Avisa el cambio de filtro por
 * medio de un callback, sin conocer como se filtran o pintan las tareas.
 */
export class FilterView {
  #buttons;
  #onChange;

  constructor(buttons, onChange) {
    this.#buttons = buttons;
    this.#onChange = onChange;

    this.#buttons.forEach((button) => {
      button.addEventListener('click', () => this.#selectFilter(button));
    });
  }

  #selectFilter(selectedButton) {
    this.#buttons.forEach((button) => button.classList.remove('active'));
    selectedButton.classList.add('active');

    this.#onChange(selectedButton.getAttribute('data-filter'));
  }
}
