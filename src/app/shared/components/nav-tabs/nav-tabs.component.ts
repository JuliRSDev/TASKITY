import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-nav-tabs',
  templateUrl: './nav-tabs.component.html',
  styleUrls: ['./nav-tabs.component.scss'],
  imports: [IonicModule]
})
export class NavTabsComponent {
  @Input() activeView: 'tasks' | 'categories' = 'tasks';
  @Output() viewChange = new EventEmitter<'tasks' | 'categories'>();

  setView(view: 'tasks' | 'categories') {
    this.viewChange.emit(view);
  }
}
