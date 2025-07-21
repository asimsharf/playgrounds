import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {SidenavComponent} from './sidenav/sidenav.component';
import {BodyComponent} from './body/body.component';
interface SideNavToggle{
  screenWidth: number;
  collapsed: boolean;
}
@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, SidenavComponent, BodyComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  isSideNavCollapsed: boolean = false;
  screenWidth: number = 0;
  protected onToggleSideNav(data: SideNavToggle):void {
    this.screenWidth = data.screenWidth;
    this.isSideNavCollapsed = data.collapsed;
    console.log('isSideNavCollapsed', data);
  }

  isArabic = true;


  protected toggleLang() {
    this.isArabic = !this.isArabic;
  }
}
