import { Task } from './task';

export function calculateProgress(tasks: Task[]): number {
    if (tasks.length === 0) return 0;
    const done = tasks.filter(t => t.status === 'done').length;
    return Math.round((done / tasks.length) * 100);
}

export function calculateTotalHours(tasks: Task[]): number {
    return tasks.reduce((sum, task) => sum + task.estimatedHours, 0);
}