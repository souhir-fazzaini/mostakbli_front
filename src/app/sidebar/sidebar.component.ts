import { Component, OnInit } from '@angular/core';


export interface RouteInfo {
    path: string;
    title: string;
    icon: string;
    class: string;
}

export const ROUTES: RouteInfo[] = [
  { path: '/dashboard', title: 'Dashboard', icon: '', class: '' },
  { path: '/calculator', title: 'Calculateur Du Score', icon: '', class: '' },
  { path: '/skills', title: 'Évaluation des Compétences', icon: '', class: '' },
  { path: '/forum', title: 'Forum et Discussions', icon: '', class: '' },
  { path: '/user', title: 'Profile', icon: '', class: '' },
  { path: '/videos', title: 'Videos', icon: '', class: '' },

  // Ajout de l'événement ici
  { path: '/universitys', title: 'Universités', icon: '', class: '' },
  { path: 'support/faq', title: 'Support', icon: '', class: '' }, // Icon for Support


];


@Component({
    moduleId: module.id,
    selector: 'sidebar-cmp',
    templateUrl: 'sidebar.component.html',
})

export class SidebarComponent implements OnInit {
    public menuItems: any[];
    ngOnInit() {
        this.menuItems = ROUTES.filter(menuItem => menuItem);
    }
}
