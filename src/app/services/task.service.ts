import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [
    { id: 1, title: 'Learn Angular', description: 'Study components and services', completed: false, priority: 'high' },
    { id: 2, title: 'Write Tests', description: 'Implement unit tests', completed: true, priority: 'medium' }
  ];

  getTasksByPriority(priority: Task['priority']): Task[] {
    return this.tasks.filter(task => task.priority === priority);
  }

  getCompletedTasks(): Task[] {
    return this.tasks.filter(task => task.completed);
  }

  getCompletionPercentage(): number {
    if (this.tasks.length === 0) return 0;
    const completed = this.tasks.filter(task => task.completed).length;
    return Math.round((completed / this.tasks.length) * 100);
  }

  addTask(task: Omit<Task, 'id'>): Task {
    const newTask: Task = {
      ...task,
      id: Math.max(...this.tasks.map(t => t.id)) + 1
    };
    this.tasks.push(newTask);
    return newTask;
  }
}
