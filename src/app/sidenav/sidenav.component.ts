import {Component, EventEmitter, HostListener, Input, OnInit, Output} from '@angular/core';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {animate, keyframes, style, transition, trigger} from '@angular/animations';


interface SideNavToggle {
  screenWidth: number;
  collapsed: boolean;
}


@Component({
  selector: 'app-sidenav',
  imports: [
    NgForOf,
    RouterLink,
    NgIf,
    NgClass,
    RouterLinkActive
  ],
  templateUrl: './sidenav.component.html',
  styleUrl: './sidenav.component.scss',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({opacity: 0}),
        animate('350ms', style({opacity: 1}))
      ]),
      transition(':leave', [
        animate('350ms', style({opacity: 0}))
      ])
    ]),
    trigger('rotate', [
      transition(':enter', [
        animate('1000ms', keyframes([
          style({transform: 'rotate(0deg)', offset: '0'}),
          style({transform: 'rotate(2turn)', offset: '1'})
        ]))
      ])
    ])
  ]
})
export class SidenavComponent implements OnInit {
  @Output() onToggleSideNav: EventEmitter<SideNavToggle> = new EventEmitter();
  @Output() languageToggle = new EventEmitter<void>();
  @Input() isArabic = false;

  screenWidth: number = 0;
  collapsed: boolean = false;
  navData = [
    {
      routeLink: 'dashboard',
      icon: 'fa fa-dashboard',
      label: 'Dashboard'
    },
    {
      routeLink: 'profile',
      icon: 'fa fa-user',
      label: 'Profile'
    },
    {
      routeLink: 'settings',
      icon: 'fa fa-cog',
      label: 'Settings'
    },
    {
      routeLink: 'help',
      icon: 'fa fa-question-circle',
      label: 'Help'
    }
  ];

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }

  @HostListener('window:resize', ['$event'])
  protected onResize(event: any): void {
    this.screenWidth = window.innerWidth;
    if (this.screenWidth <= 768) {
      this.collapsed = true;
      this.onToggleSideNav.emit({collapsed: this.collapsed, screenWidth: this.screenWidth});
    }
  }

  protected toggleCollapse(): void {
    this.collapsed = !this.collapsed;
    this.onToggleSideNav.emit({collapsed: this.collapsed, screenWidth: this.screenWidth});
  }

  protected closeSidenav(): void {
    this.collapsed = false;
    this.onToggleSideNav.emit({collapsed: this.collapsed, screenWidth: this.screenWidth});
  }

  toggleLanguage() {
    this.languageToggle.emit();
  }

}
