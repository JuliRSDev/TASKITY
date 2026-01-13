import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [IonicModule]
})
export class HeaderComponent {
  @Input() progressPercentage: number = 0;
  @Output() refreshConfig = new EventEmitter<void>();
  
  isRefreshing: boolean = false;

  onRefresh() {
    this.isRefreshing = true;
    this.refreshConfig.emit();
    
    setTimeout(() => {
      this.isRefreshing = false;
    }, 1000);
  }
}
