import { Component, Input } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.component.html',
  styleUrls: ['./empty-state.component.scss'],
  imports: [IonicModule]
})
export class EmptyStateComponent {
  @Input() icon: string = 'list-outline';
  @Input() title: string = 'No hay datos';
  @Input() subtitle: string = 'Crea uno para empezar';
}
