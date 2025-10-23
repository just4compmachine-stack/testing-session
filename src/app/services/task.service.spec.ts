import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';
import { Task } from '../models/task.model';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getTasksByPriority', () => {
    it('should return only high priority tasks', () => {
      const highPriorityTasks = service.getTasksByPriority('high');
      expect(highPriorityTasks.length).toBe(1);
      expect(highPriorityTasks[0].priority).toBe('high');
    });
  });

  describe('getCompletionPercentage', () => {
    it('should calculate correct completion percentage', () => {
      const percentage = service.getCompletionPercentage();
      expect(percentage).toBe(50);
    });
  });

  describe('addTask', () => {
    it('should add new task with generated ID', () => {
      const newTaskData = {
        title: 'New Task',
        description: 'Test Description',
        completed: false,
        priority: 'low' as const
      };

      const result = service.addTask(newTaskData);
      expect(result.id).toBeGreaterThan(0);
      expect(result.title).toBe('New Task');
    });
  });
});
