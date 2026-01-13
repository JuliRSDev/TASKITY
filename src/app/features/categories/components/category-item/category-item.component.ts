import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Category } from 'src/app/shared/models/interfaces/Category.interface';

@Component({
  selector: 'app-category-item',
  templateUrl: './category-item.component.html',
  styleUrls: ['./category-item.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class CategoryItemComponent {
  @Input() category!: Category;
  @Input() taskCount: number = 0;
  
  @Output() editCategory = new EventEmitter<Category>();
  @Output() deleteCategory = new EventEmitter<number>();
  
  onEdit() {
    this.editCategory.emit(this.category);
  }
  
  onDelete() {
    this.deleteCategory.emit(this.category.id);
  }
}
