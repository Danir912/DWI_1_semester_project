import { TaskStorage } from '../storage/taskStorage';
import { Task } from '../domain/task';

export function initApp(): void {
    const testTask: Task = {
        id: '1',
        title: 'Тестовое задание',
        deadline: '2025-10-01',
        estimatedHours: 5,
        weight: 10,
        status: 'todo',
        createdAt: new Date().toISOString()
    };

    TaskStorage.save([testTask]);

    const tasks = TaskStorage.load();
    console.log('Задачи из localStorage:', tasks);
}