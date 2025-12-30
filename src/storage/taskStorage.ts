import { Task } from '../domain/task';

const STORAGE_KEY = 'semester-planner-tasks';

export class TaskStorage {
    static load(): Task[] {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];

        try {
            const parsed = JSON.parse(raw) as Task[];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            console.warn('Failed to parse tasks from localStorage');
            return [];
        }
    }

    static save(tasks: Task[]): void {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }

    static clear(): void {
        localStorage.removeItem(STORAGE_KEY);
    }
}