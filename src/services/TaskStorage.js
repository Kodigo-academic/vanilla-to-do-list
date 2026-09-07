/**
 * Contrato de persistencia para las tareas.
 *
 * Cualquier forma de guardar tareas (localStorage, IndexedDB, una API, etc.)
 * debe implementar estos dos metodos. Asi, TaskService nunca depende de
 * localStorage directamente, sino de esta abstraccion (DIP), y se puede
 * agregar una nueva forma de guardar sin tocar el codigo que ya funciona (OCP).
 * Cualquier clase que herede de esta debe poder usarse en su lugar sin
 * romper nada (LSP).
 */
export class TaskStorage {
  load() {
    throw new Error('load() debe ser implementado por la subclase');
  }

  save(_tasks) {
    throw new Error('save() debe ser implementado por la subclase');
  }
}
