export type TaskStatus = 'todo' | 'done';

export interface Task {
    id: string;
    title: string;
    course?: string;
    deadline: string;
    estimatedHours: number;
    // Баллы (сложность), пока просто число.
    weight: number;
    status: TaskStatus;
    createdAt: string;
}