import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Task } from 'src/app/shared/models/interfaces/Task.interface';


@Component({
  selector: 'app-task-item',
  templateUrl: './task-item.component.html',
  styleUrls: ['./task-item.component.scss'],
  imports: [IonicModule, CommonModule]
})
export class TaskItemComponent {
  @Input() task!: Task;
  @Input() categoryColor: string = '#e5e7eb';
  
  @Output() toggleComplete = new EventEmitter<number>();
  @Output() editTask = new EventEmitter<Task>();
  @Output() deleteTask = new EventEmitter<number>();
  
  onToggle() {
    this.toggleComplete.emit(this.task.id);
  }
  
  onEdit() {
    this.editTask.emit(this.task);
  }
  
  onDelete() {
    this.deleteTask.emit(this.task.id);
  }
}
