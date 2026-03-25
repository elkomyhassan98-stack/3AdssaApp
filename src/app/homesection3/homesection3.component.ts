import { Component } from '@angular/core';
import { StateItem } from '../interface/state-item';
import { CuarddesignComponent } from "./cuarddesign/cuarddesign.component";

@Component({
  selector: 'app-homesection3',
  imports: [CuarddesignComponent],
  templateUrl: './homesection3.component.html',
  styleUrl: './homesection3.component.css',
})
export class Homesection3Component {
  stats: StateItem[] = [
    { icon: 'fa-solid fa-sun', value: 'إضاءة', lable: '3 مقالة' },
    { icon: 'fa-solid fa-user', value: 'بورتريه', lable: '3 مقالة' },
    { icon: 'fa-solid fa-mountain-sun', value: 'مناظر طبيعية', lable: '2 مقالة' },
    { icon: 'fa-solid fa-sliders', value: 'تقنيات', lable: '5 مقالة' },
    { icon: 'fa-solid fa-sun', value: 'معدات', lable: '3 مقالة' }
  ];
}
