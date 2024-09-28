import {Component, Input} from '@angular/core';
import {Clipboard} from '@angular/cdk/clipboard';
import {trigger, state, style, transition, animate} from '@angular/animations';

@Component({
  selector: 'app-hoverable-badge',
  templateUrl: './hoverable-badge.html',
  styleUrl: './hoverable-badge.css',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({opacity: 0}),
        animate('1000ms', style({opacity: 1}))
      ]),
      transition(':leave', [
        animate('300ms', style({opacity: 0}))
      ])
    ]),
    trigger('fadeInDelayed', [
      transition(':enter', [
        style({opacity: 0}),
        animate('300ms 300ms', style({opacity: 1})) // 300ms delay
      ])
    ])
  ]
})
export class HoverableBadge {
  isHovered: boolean = false;
  @Input() tabletName: string = '';

  constructor(private clipboard: Clipboard) {
  }

  copyToClipboard(text: string) {
    this.clipboard.copy(text);
  }
}
