import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Category } from 'src/app/shared/models/interfaces/Category.interface';

@Component({
  selector: 'app-task-filter',
  templateUrl: './task-filter.component.html',
  styleUrls: ['./task-filter.component.scss'],
  imports: [IonicModule, CommonModule]
})
export class TaskFilterComponent {
  @Input() categories: Category[] = [];
  @Input() selectedCategory: string = 'todas';
  @Output() categoryChange = new EventEmitter<string>();
  
  selectCategory(category: string) {
    this.categoryChange.emit(category);
  }
}
