import { Component, Input } from '@angular/core';
import { StateItem } from '../../interface/state-item';

@Component({
  selector: 'app-glasscard',
  imports: [],
  templateUrl: './glasscard.component.html',
  styleUrl: './glasscard.component.css',
})
export class GlasscardComponent {
  @Input() data!: StateItem;
}
