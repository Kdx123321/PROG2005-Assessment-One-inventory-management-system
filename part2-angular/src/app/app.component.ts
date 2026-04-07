/**
 * PROG2005 - Programming Mobile Systems
 * Assessment 2 - Part 2: Angular Inventory Management System
 * Author: Dexin Kong
 * Student ID: 24832287
 * 
 * App Component - Root component with navigation bar
 */

import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-root',
    standalone: true,  // Angular 17+ uses standalone components by default
    imports: [RouterOutlet, RouterLink, RouterLinkActive],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css']
})
export class AppComponent {
    title = 'Inventory Management System';
}