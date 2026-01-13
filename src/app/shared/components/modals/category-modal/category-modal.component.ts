import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Category } from 'src/app/shared/models/interfaces/Category.interface';

@Component({
  selector: 'app-category-modal',
  templateUrl: './category-modal.component.html',
  styleUrls: ['./category-modal.component.scss'],
  imports: [IonicModule, CommonModule, FormsModule],
})
export class CategoryModalComponent {
  @Input() isOpen: boolean = false;
  @Input() editingCategory: Category | null = null;
  @Input() newCategory: { name: string; color: string } = {
    name: '',
    color: '#3b82f6',
  };
  @Input() colorOptions: string[] = [
    '#3b82f6',
    '#10b981',
    '#f59e0b',
    '#ef4444',
    '#8b5cf6',
    '#ec4899',
    '#06b6d4',
    '#14b8a6',
  ];

  @Output() modalClose = new EventEmitter<void>();
  @Output() categorySave = new EventEmitter<void>();
  @Output() categoryChange = new EventEmitter<{
    name: string;
    color: string;
  }>();
  @Output() colorSelect = new EventEmitter<string>();

  onCategoryNameChange(value: string) {
    const updatedCategory = { ...this.newCategory, name: value };
    this.categoryChange.emit(updatedCategory);
  }

  onColorSelect(color: string) {
    this.colorSelect.emit(color);
  }

  onSave() {
    this.categorySave.emit();
  }

  onClose() {
    this.modalClose.emit();
  }
}
