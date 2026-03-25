import { Component, Input } from '@angular/core';
import { StateItem } from '../../interface/state-item';

@Component({
  selector: 'app-cuardsection',
  imports: [],
  templateUrl: './cuardsection.component.html',
  styleUrl: './cuardsection.component.css',
})
export class CuardsectionComponent {
  @Input() data!: StateItem;
}
