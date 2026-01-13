import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AlertController, IonicModule } from '@ionic/angular';
import { FeatureFlagService } from 'src/app/core/services/feature-flag.service';
import { CategoryItemComponent } from 'src/app/features/categories/components/category-item/category-item.component';
import { EmptyStateComponent } from 'src/app/shared/components/empty-state/empty-state.component';
import { HeaderComponent } from 'src/app/shared/components/header/header.component';
import { CategoryModalComponent } from 'src/app/shared/components/modals/category-modal/category-modal.component';
import { TaskModalComponent } from 'src/app/shared/components/modals/task-modal/task-modal.component';
import { NavTabsComponent } from 'src/app/shared/components/nav-tabs/nav-tabs.component';
import { colors } from 'src/app/shared/models/constants/colors.constant';
import { Category } from 'src/app/shared/models/interfaces/Category.interface';
import { Task } from 'src/app/shared/models/interfaces/Task.interface';
import { NotificationService } from 'src/app/shared/services/notification.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { TaskFilterComponent } from '../../components/task-filter/task-filter.component';
import { TaskItemComponent } from '../../components/task-item/task-item.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    HeaderComponent,
    NavTabsComponent,
    EmptyStateComponent,
    TaskFilterComponent,
    TaskItemComponent,
    CategoryItemComponent,
    TaskModalComponent,
    CategoryModalComponent,
  ],
})
export class HomePage implements OnInit {
  private alertController = inject(AlertController);
  private featureFlagService = inject(FeatureFlagService);
  private notificationService = inject(NotificationService);
  private storageService = inject(StorageService);

  tasks: Task[] = [];
  categories: Category[] = [];
  selectedCategory: string = 'todas';
  showTaskModal: boolean = false;
  showCategoryModal: boolean = false;
  editingTask: Task | null = null;
  editingCategory: Category | null = null;
  newTask: { title: string; category: string } = { title: '', category: '' };
  newCategory: { name: string; color: string } = { name: '', color: '#3b82f6' };
  view: 'tasks' | 'categories' = 'tasks';
  colorOptions: string[] = colors;

  // Feature flag for the create task button
  showCreateTaskButton: boolean = true;
  isRefreshing: boolean = false;

  ngOnInit() {
    this.loadData();

    // Subscribe to feature flag changes from Firebase Remote Config
    this.featureFlagService
      .getFeatureFlag('flag_create_task')
      .subscribe((enabled) => {
        this.showCreateTaskButton = enabled;
      });
  }

  loadData() {
    // Load data from storage service
    this.tasks = this.storageService.getTasks();
    this.categories = this.storageService.getCategories();

    // If no data is saved, initialize with default data
    if (this.tasks.length === 0 && this.categories.length === 0) {
      this.storageService.initializeDefaultData();
      this.tasks = this.storageService.getTasks();
      this.categories = this.storageService.getCategories();
    }
  }

  // Method to manually refresh remote configuration
  async refreshRemoteConfig() {
    this.isRefreshing = true;

    try {
      await this.featureFlagService.refreshRemoteConfig();
      this.notificationService.showToast(
        'Configuración actualizada correctamente'
      );
    } catch (error) {
      this.notificationService.showToast(
        'Error al actualizar la configuración',
        'warning'
      );
      console.error('Error refreshing Remote Config:', error);
    } finally {
      this.isRefreshing = false;
    }
  }

  get filteredTasks(): Task[] {
    return this.selectedCategory === 'todas'
      ? this.tasks
      : this.tasks.filter((task) => task.category === this.selectedCategory);
  }

  setView(view: 'tasks' | 'categories') {
    this.view = view;
  }

  setSelectedCategory(category: string) {
    this.selectedCategory = category;
  }

  getCategoryColor(categoryName: string): string {
    const category = this.categories.find((c) => c.name === categoryName);
    return category ? category.color : '#6b7280';
  }

  getProgressPercentage(): number {
    const completedCount = this.tasks.filter((t) => t.completed).length;
    const totalCount = this.tasks.length;
    return totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  }

  getTaskCountByCategory(categoryName: string): number {
    return this.tasks.filter((t) => t.category === categoryName).length;
  }

  addTask() {
    if (this.newTask.title.trim() && this.newTask.category) {
      if (this.editingTask) {
        this.tasks = this.tasks.map((t) =>
          t.id === this.editingTask!.id
            ? {
                ...t,
                title: this.newTask.title,
                category: this.newTask.category,
              }
            : t
        );
        this.editingTask = null;
      } else {
        const newId =
          this.tasks.length > 0
            ? Math.max(...this.tasks.map((t) => t.id)) + 1
            : 1;
        this.tasks.push({
          id: newId,
          title: this.newTask.title,
          category: this.newTask.category,
          completed: false,
        });
      }

      this.storageService.saveTasks(this.tasks);
      this.closeTaskModal();
      this.notificationService.showToast(
        this.editingTask ? 'Tarea actualizada' : 'Tarea creada'
      );
    } else {
      this.notificationService.showToast(
        'Por favor completa todos los campos',
        'warning'
      );
    }
  }

  // Method to confirm task deletion
  async confirmDeleteTask(id: number) {
    const alert = await this.alertController.create({
      header: '¿Eliminar tarea?',
      message:
        '¿Estás seguro de que deseas eliminar esta tarea? Esta acción no se puede deshacer.',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          cssClass: 'alert-cancel-button',
        },
        {
          text: 'Eliminar',
          role: 'confirm',
          cssClass: 'alert-delete-button',
          handler: () => {
            this.deleteTask(id);
          },
        },
      ],
      cssClass: 'alert-centered',
    });

    await alert.present();
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
    this.storageService.saveTasks(this.tasks);
    this.notificationService.showToast('Tarea eliminada');
  }

  toggleTask(id: number) {
    this.tasks = this.tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    this.storageService.saveTasks(this.tasks);
  }

  addCategory() {
    if (this.newCategory.name.trim()) {
      const normalizedName = this.newCategory.name.toLowerCase().trim();

      // Check if a category with that name already exists
      const categoryExists = this.categories.some(
        (c) =>
          c.name.toLowerCase() === normalizedName &&
          (!this.editingCategory || c.id !== this.editingCategory.id)
      );

      if (categoryExists) {
        this.notificationService.showToast(
          'Ya existe una categoría con ese nombre',
          'warning'
        );
        return;
      }

      if (this.editingCategory) {
        const oldName = this.editingCategory.name;

        // Update the category
        this.categories = this.categories.map((c) =>
          c.id === this.editingCategory!.id
            ? { ...c, name: normalizedName, color: this.newCategory.color }
            : c
        );

        // Update tasks that use this category
        this.tasks = this.tasks.map((t) =>
          t.category === oldName ? { ...t, category: normalizedName } : t
        );

        this.editingCategory = null;
      } else {
        const newId =
          this.categories.length > 0
            ? Math.max(...this.categories.map((c) => c.id)) + 1
            : 1;
        this.categories.push({
          id: newId,
          name: normalizedName,
          color: this.newCategory.color,
        });
      }

      this.storageService.saveCategories(this.categories);
      this.storageService.saveTasks(this.tasks);
      this.closeCategoryModal();
      this.notificationService.showToast(
        this.editingCategory ? 'Categoría actualizada' : 'Categoría creada'
      );
    } else {
      this.notificationService.showToast(
        'Por favor completa todos los campos',
        'warning'
      );
    }
  }

  // Method to confirm category deletion
  async confirmDeleteCategory(id: number) {
    const category = this.categories.find((c) => c.id === id);
    if (!category) return;

    // Check if there are tasks using this category
    const tasksWithCategory = this.tasks.filter(
      (t) => t.category === category.name
    );

    if (tasksWithCategory.length > 0) {
      // Show alert that the category cannot be deleted
      const alert = await this.alertController.create({
        header: 'No se puede eliminar',
        message: `Esta categoría tiene ${tasksWithCategory.length} tareas asociadas. Debes eliminar o reasignar estas tareas antes de eliminar la categoría.`,
        buttons: ['Entendido'],
        cssClass: 'alert-centered',
      });

      await alert.present();
    } else {
      // Show deletion confirmation
      const alert = await this.alertController.create({
        header: '¿Eliminar categoría?',
        message: `¿Estás seguro de que deseas eliminar la categoría "${category.name}"? Esta acción no se puede deshacer.`,
        buttons: [
          {
            text: 'Cancelar',
            role: 'cancel',
            cssClass: 'alert-cancel-button',
          },
          {
            text: 'Eliminar',
            role: 'confirm',
            cssClass: 'alert-delete-button',
            handler: () => {
              this.deleteCategory(id);
            },
          },
        ],
        cssClass: 'alert-centered',
      });

      await alert.present();
    }
  }

  deleteCategory(id: number) {
    const category = this.categories.find((c) => c.id === id);
    if (!category) return;

    this.categories = this.categories.filter((c) => c.id !== id);

    if (this.selectedCategory === category.name) {
      this.selectedCategory = 'todas';
    }

    this.storageService.saveCategories(this.categories);
    this.notificationService.showToast('Categoría eliminada');
  }

  startEditTask(task: Task) {
    this.editingTask = task;
    this.newTask = { title: task.title, category: task.category };
    this.showTaskModal = true;
  }

  startEditCategory(category: Category) {
    this.editingCategory = category;
    this.newCategory = { name: category.name, color: category.color };
    this.showCategoryModal = true;
  }

  openTaskModal() {
    this.editingTask = null;
    this.newTask = { title: '', category: '' };
    this.showTaskModal = true;
  }

  closeTaskModal() {
    this.showTaskModal = false;
    this.editingTask = null;
    this.newTask = { title: '', category: '' };
  }

  openCategoryModal() {
    this.editingCategory = null;
    this.newCategory = { name: '', color: '#3b82f6' };
    this.showCategoryModal = true;
  }

  closeCategoryModal() {
    this.showCategoryModal = false;
    this.editingCategory = null;
    this.newCategory = { name: '', color: '#3b82f6' };
  }

  setNewCategoryColor(color: string) {
    this.newCategory.color = color;
  }

  updateNewTask(task: { title: string; category: string }) {
    this.newTask = task;
  }

  updateNewCategory(category: { name: string; color: string }) {
    this.newCategory = category;
  }
}