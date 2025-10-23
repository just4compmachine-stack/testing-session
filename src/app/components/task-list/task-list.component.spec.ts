// components/task-list/task-list.component.spec.ts
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskListComponent } from './task-list.component';
import { TaskService } from '../../services/task.service';
import { By } from '@angular/platform-browser';
import { Task } from '../../models/task.model';

const mockTaskService = {
  getTasksByPriority: jasmine.createSpy('getTasksByPriority'),
  getCompletedTasks: jasmine.createSpy('getCompletedTasks'),
  getCompletionPercentage: jasmine.createSpy('getCompletionPercentage'),
  addTask: jasmine.createSpy('addTask')
};

describe('TaskListComponent (Standalone)', () => {
  let component: TaskListComponent;
  let fixture: ComponentFixture<TaskListComponent>;
  let taskService: jasmine.SpyObj<TaskService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskListComponent],
      providers: [
        { provide: TaskService, useValue: mockTaskService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskListComponent);
    component = fixture.componentInstance;
    taskService = TestBed.inject(TaskService) as jasmine.SpyObj<TaskService>;

    taskService.addTask.and.callFake((task: any) => ({
      ...task,
      id: Date.now()
    }));

    // SPY ON loadTasks TO PREVENT DEFAULT DATA LOADING
    spyOn(component, 'loadTasks').and.callFake(() => {
      // Don't load default data during tests unless we want to
    });
  });

  // FIXED: Test template rendering with signals
  it('should display tasks in template using signal values', () => {
    // ARRANGE: Set signal values with our test data
    const testTasks: Task[] = [
      { id: 1, title: 'Signal Task', description: 'Testing Signals', completed: false, priority: 'high' }
    ];

    component.tasks.set(testTasks);
    component.filteredTasks.set(testTasks);

    // ACT: Update template binding
    fixture.detectChanges();

    // ASSERT: Verify DOM shows our specific test data
    const taskElement = fixture.nativeElement.querySelector('.task-item h3');
    expect(taskElement.textContent).toContain('Signal Task');

    const descriptionElement = fixture.nativeElement.querySelector('.task-item p');
    expect(descriptionElement.textContent).toContain('Testing Signals');
  });

  // FIXED: Test with component initialization
  it('should display initial tasks after ngOnInit', () => {
    // ARRANGE: Allow loadTasks to run for this specific test
    (component.loadTasks as jasmine.Spy).and.callThrough();

    // ACT: Let ngOnInit run and set initial data
    fixture.detectChanges();

    // ASSERT: Verify the default tasks from loadTasks() are displayed
    const taskElements = fixture.nativeElement.querySelectorAll('.task-item h3');

    // Check that we have the expected number of tasks
    expect(taskElements.length).toBe(3);

    // Verify specific default tasks are displayed
    expect(taskElements[0].textContent).toContain('Learn Angular');
    expect(taskElements[1].textContent).toContain('Write Tests');
    expect(taskElements[2].textContent).toContain('Deploy App');
  });

  // FIXED: Dynamic updates to signals reflect in template
  it('should update template when signals change dynamically', () => {
    // ARRANGE: Initial setup without default data
    fixture.detectChanges();

    // ACT: Update signals with new data
    const newTasks: Task[] = [
      { id: 10, title: 'Dynamic Task', description: 'Added dynamically', completed: true, priority: 'medium' }
    ];
    component.tasks.set(newTasks);
    component.filteredTasks.set(newTasks);

    // Trigger change detection to update template
    fixture.detectChanges();

    // ASSERT: Verify new data is displayed
    const taskElement = fixture.nativeElement.querySelector('.task-item h3');
    expect(taskElement.textContent).toContain('Dynamic Task');

    // Verify the old default tasks are gone
    const hasOldTask = fixture.nativeElement.textContent.includes('Learn Angular');
    expect(hasOldTask).toBeFalse();
  });

  // FIXED: Empty state handling
  it('should handle empty task list', () => {
    // ARRANGE: Set empty signals
    component.tasks.set([]);
    component.filteredTasks.set([]);
    fixture.detectChanges();

    // ASSERT: Verify no task items are rendered
    const taskItems = fixture.nativeElement.querySelectorAll('.task-item');
    expect(taskItems.length).toBe(0);

    // Verify statistics show 0
    const statsElement = fixture.nativeElement.querySelector('.stats');
    expect(statsElement.textContent).toContain('Total: 0');
    expect(statsElement.textContent).toContain('Completed: 0');
    expect(statsElement.textContent).toContain('Progress: 0%');
  });

  // FIXED: Filtered tasks display correctly
  it('should only show filtered tasks in template', () => {
    // ARRANGE: Mix of tasks with different priorities
    const mixedTasks: Task[] = [
      { id: 1, title: 'High Pri Task', description: 'Important', completed: false, priority: 'high' },
      { id: 2, title: 'Medium Pri Task', description: 'Normal', completed: false, priority: 'medium' },
      { id: 3, title: 'Another High', description: 'Also important', completed: true, priority: 'high' }
    ];

    component.tasks.set(mixedTasks);

    // ACT: Filter to show only high priority tasks
    component.filterByPriority('high');
    fixture.detectChanges();

    // ASSERT: Only high priority tasks should be visible
    const taskElements = fixture.nativeElement.querySelectorAll('.task-item h3');
    expect(taskElements.length).toBe(2); // Only high priority tasks

    // Get all task titles from the template
    const taskTitles = Array.from(taskElements).map((el: any) => el.textContent);
    expect(taskTitles).toContain('High Pri Task');
    expect(taskTitles).toContain('Another High');

    // Verify medium priority task is NOT displayed
    const templateContent = fixture.nativeElement.textContent;
    expect(templateContent).not.toContain('Medium Pri Task');
  });

  // NEW TEST: Verify computed signals work correctly
  it('should compute correct statistics with signals', () => {
    // ARRANGE: Set specific task state
    const testTasks: Task[] = [
      { id: 1, title: 'Task 1', description: 'Desc 1', completed: true, priority: 'high' },
      { id: 2, title: 'Task 2', description: 'Desc 2', completed: false, priority: 'medium' },
      { id: 3, title: 'Task 3', description: 'Desc 3', completed: true, priority: 'low' }
    ];
    component.tasks.set(testTasks);

    // ACT & ASSERT: Verify computed signals
    expect(component.completedCount()).toBe(2);
    expect(component.completionPercentage()).toBe(67);
  });

  // NEW TEST: Form validation prevents empty tasks
  it('should not add task with empty or whitespace title', () => {
    // ARRANGE: Set initial state and track service calls
    const initialTaskCount = component.tasks().length;
    taskService.addTask.calls.reset();

    // TEST 1: Empty title
    component.newTaskTitle = '';
    component.newTaskDescription = 'Valid description';
    component.addTask();
    expect(taskService.addTask).not.toHaveBeenCalled();
    expect(component.tasks().length).toBe(initialTaskCount);

    // TEST 2: Whitespace title
    component.newTaskTitle = '   ';
    component.newTaskDescription = 'Valid description';
    component.addTask();
    expect(taskService.addTask).not.toHaveBeenCalled();
    expect(component.tasks().length).toBe(initialTaskCount);

    // TEST 3: Valid title
    component.newTaskTitle = 'Valid Task';
    component.newTaskDescription = 'Valid description';
    component.addTask();
    expect(taskService.addTask).toHaveBeenCalledTimes(1);
    expect(component.tasks().length).toBe(initialTaskCount + 1);
  });

  // NEW TEST: Toggle task updates both signals correctly
  it('should toggle task completion and update both tasks and filteredTasks signals', () => {
    // ARRANGE: Create test tasks
    const testTasks: Task[] = [
      { id: 1, title: 'Task 1', description: 'Desc 1', completed: false, priority: 'high' },
      { id: 2, title: 'Task 2', description: 'Desc 2', completed: false, priority: 'high' }
    ];
    component.tasks.set([...testTasks]);
    component.filteredTasks.set([...testTasks]);
    fixture.detectChanges();

    // ACT: Toggle first task
    component.toggleTask(testTasks[0]);

    // ASSERT: Verify both signals were updated
    expect(component.tasks()[0].completed).toBeTrue();
    expect(component.filteredTasks()[0].completed).toBeTrue();

    // Verify second task unchanged
    expect(component.tasks()[1].completed).toBeFalse();
    expect(component.filteredTasks()[1].completed).toBeFalse();
  });
});
