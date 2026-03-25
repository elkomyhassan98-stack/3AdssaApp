import { Component, Input } from '@angular/core';
import { StateItem } from '../../interface/state-item';

@Component({
  selector: 'app-cuardsection1',
  imports: [],
  templateUrl: './cuardsection1.component.html',
  styleUrl: './cuardsection1.component.css',
})
export class Cuardsection1Component {
  @Input() data!: StateItem;
}
