
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {

  menuItems = [
    {
      title: 'MAIN MENU',
      items: [
        {
          name: 'Dashboard',
          icon: 'bi-speedometer2',
          route: '/dashboard'
        }
      ]
    },
    {
      title: 'MANAGEMENT',
      items: [
        {
          name: 'Students',
          icon: 'bi-people',
          route: '/students'
        },
        {
          name: 'Courses',
          icon: 'bi-book',
          route: '/courses'
        }
      ]
    }
  ];

}
