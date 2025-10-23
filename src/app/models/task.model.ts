export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate?: Date;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
}
