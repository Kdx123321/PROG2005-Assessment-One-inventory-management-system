/**
 * PROG2005 - Programming Mobile Systems
 * Assessment 2 - Part 2: Angular Inventory Management System
 * Author: Dexin Kong
 * Student ID: 24832287
 * 
 * App Routes - Defines all routes for the application
 */

import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: '**', redirectTo: '/home' }
];