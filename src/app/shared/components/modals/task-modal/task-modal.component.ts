import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Category } from 'src/app/shared/models/interfaces/Category.interface';
import { Task } from 'src/app/shared/models/interfaces/Task.interface';

@Component({
  selector: 'app-task-modal',
  templateUrl: './task-modal.component.html',
  styleUrls: ['./task-modal.component.scss'],
  imports: [IonicModule, CommonModule, FormsModule]
})
export class TaskModalComponent {
  @Input() isOpen: boolean = false;
  @Input() categories: Category[] = [];
  @Input() editingTask: Task | null = null;
  @Input() newTask: { title: string; category: string } = { title: '', category: '' };
  
  @Output() modalClose = new EventEmitter<void>();
  @Output() taskSave = new EventEmitter<void>();
  @Output() taskChange = new EventEmitter<{ title: string; category: string }>();
  
  onTaskChange(field: 'title' | 'category', value: string) {
    const updatedTask = { ...this.newTask, [field]: value };
    this.taskChange.emit(updatedTask);
  }
  
  onSave() {
    this.taskSave.emit();
  }
  
  onClose() {
    this.modalClose.emit();
  }
}
