import { Injectable } from '@angular/core';
import { Category } from '../models/interfaces/Category.interface';
import { Task } from '../models/interfaces/Task.interface';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly TASKS_KEY = 'taskify_tasks';
  private readonly CATEGORIES_KEY = 'taskify_categories';
  
  constructor() {}
  
  // Métodos para tareas
  getTasks(): Task[] {
    const tasksData = localStorage.getItem(this.TASKS_KEY);
    return tasksData ? JSON.parse(tasksData) : [];
  }
  
  saveTasks(tasks: Task[]): void {
    localStorage.setItem(this.TASKS_KEY, JSON.stringify(tasks));
  }
  
  // Métodos para categorías
  getCategories(): Category[] {
    const categoriesData = localStorage.getItem(this.CATEGORIES_KEY);
    return categoriesData ? JSON.parse(categoriesData) : [];
  }
  
  saveCategories(categories: Category[]): void {
    localStorage.setItem(this.CATEGORIES_KEY, JSON.stringify(categories));
  }
  
  // Inicializar datos por defecto si no existen
  initializeDefaultData(): void {
    const tasks = this.getTasks();
    const categories = this.getCategories();
    
    if (tasks.length === 0 && categories.length === 0) {
      const defaultCategories: Category[] = [
        { id: 1, name: 'trabajo', color: '#3b82f6' },
        { id: 2, name: 'personal', color: '#10b981' },
        { id: 3, name: 'salud', color: '#f59e0b' },
      ];
      
      const defaultTasks: Task[] = [
        {
          id: 1,
          title: 'Diseñar interfaz de usuario',
          category: 'trabajo',
          completed: false,
        },
        {
          id: 2,
          title: 'Comprar víveres',
          category: 'personal',
          completed: false,
        },
        { id: 3, title: 'Hacer ejercicio', category: 'salud', completed: true },
      ];
      
      this.saveCategories(defaultCategories);
      this.saveTasks(defaultTasks);
    }
  }
}
