import { Component } from '@angular/core';
import { StateItem } from '../interface/state-item';
import { CuardsectionComponent } from './cuardsection/cuardsection.component';

@Component({
  selector: 'app-aboutsection2',
  imports: [CuardsectionComponent],
  templateUrl: './aboutsection2.component.html',
  styleUrl: './aboutsection2.component.css',
})
export class Aboutsection2Component {
  stats: StateItem[] = [
    { icon: 'fa-solid fa-bullseye', value: 'الجودةأولاً', lable: 'محتوى مدروس ومكتوب بخبرة' },
    { icon: 'fa-solid fa-bolt', value: 'تركيز عملي', lable: 'أمثلة واقعية يمكنك تطبيقها اليوم' },
    { icon: 'fa-solid fa-handshake', value: 'المجتمع', lable: 'تعلم مع آلاف المصورين' },
    { icon: 'fa-solid fa-arrows-rotate', value: 'دائماً محدث', lable: 'أحدث الاتجاهات وأفضل الممارسات' }
  ];
}
