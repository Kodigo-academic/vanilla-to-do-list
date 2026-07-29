export class StorageService {
    constructor(storageKey = 'tasks') {
        this.storageKey = storageKey;
    }

    load() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error al cargar datos desde LocalStorage:', error);
            return [];
        }
    }

    save(data) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(data));
        } catch (error) {
            console.error('Error al guardar datos en LocalStorage:', error);
        }
    }
}
