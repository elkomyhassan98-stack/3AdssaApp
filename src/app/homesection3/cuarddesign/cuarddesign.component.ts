import { Component, Input, input } from '@angular/core';
import { StateItem } from '../../interface/state-item';

@Component({
  selector: 'app-cuarddesign',
  imports: [],
  templateUrl: './cuarddesign.component.html',
  styleUrl: './cuarddesign.component.css',
})
export class CuarddesignComponent {
  @Input() data!: StateItem;
}
