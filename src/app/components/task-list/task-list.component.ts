// components/task-list/task-list.component.ts
import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent implements OnInit {
  tasks = signal<Task[]>([]);
  filteredTasks = signal<Task[]>([]);
  newTaskTitle = '';
  newTaskDescription = '';

  constructor(private taskService: TaskService) {}

  // COMPUTED SIGNALS - AUTOMATICALLY UPDATE WHEN DEPENDENCIES CHANGE
  completedCount = computed(() =>
    this.tasks().filter(task => task.completed).length
  );

  completionPercentage = computed(() => {
    const tasks = this.tasks();
    if (tasks.length === 0) return 0;
    return Math.round((this.completedCount() / tasks.length) * 100);
  });

  ngOnInit() {
    this.loadTasks();
  }

  // INTEGRATION: Service interaction
  loadTasks() {
    const initialTasks: Task[] = [
      { id: 1, title: 'Learn Angular', description: 'Study components and services', completed: false, priority: 'high' },
      { id: 2, title: 'Write Tests', description: 'Implement unit tests', completed: true, priority: 'medium' },
      { id: 3, title: 'Deploy App', description: 'Deploy to production', completed: false, priority: 'high' }
    ];
    this.tasks.set(initialTasks);
    this.filteredTasks.set(initialTasks);
  }

  // UNIT: Pure function - filtering logic
  filterByPriority(priority: Task['priority']) {
    const filtered = this.tasks().filter(task => task.priority === priority);
    this.filteredTasks.set(filtered);
  }

  // UNIT: Simple method
  showAllTasks() {
    this.filteredTasks.set(this.tasks());
  }

  // INTEGRATION: Service interaction + state update
  addTask() {
    if (!this.newTaskTitle.trim()) return;

    const newTask = this.taskService.addTask({
      title: this.newTaskTitle.trim(),
      description: this.newTaskDescription.trim(),
      completed: false,
      priority: 'medium'
    });

    // UPDATE SIGNALS IMMUTABLY
    this.tasks.update(tasks => [...tasks, newTask]);
    this.filteredTasks.update(tasks => [...tasks, newTask]);

    // Reset form
    this.newTaskTitle = '';
    this.newTaskDescription = '';
  }

  // UNIT: State modification
  toggleTask(task: Task) {
    // Update the task completion status
    const updatedTask = { ...task, completed: !task.completed };

    // Update tasks signal
    this.tasks.update(tasks =>
      tasks.map(t => t.id === task.id ? updatedTask : t)
    );

    // Update filtered tasks signal
    this.filteredTasks.update(tasks =>
      tasks.map(t => t.id === task.id ? updatedTask : t)
    );
  }
}
