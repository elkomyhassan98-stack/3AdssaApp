import { Component } from '@angular/core';
import { StateItem } from '../interface/state-item';
import { GlasscardComponent } from './glasscard/glasscard.component';

@Component({
  selector: 'app-homesection1',
  imports: [GlasscardComponent],
  templateUrl: './homesection1.component.html',
  styleUrl: './homesection1.component.css',
})
export class Homesection1Component {
  stats: StateItem[] = [
    { icon: 'fa-solid fa-newspaper', value: '+50', lable: 'مقالة' },
    { icon: 'fa-solid fa-users', value: '+10ألف', lable: 'قارئ' },
    { icon: 'fa-solid fa-folder-open', value: '4', lable: 'تصنيفات' },
    { icon: 'fa-solid fa-pen-nib', value: '6', lable: 'كاتب' }
  ];
}
