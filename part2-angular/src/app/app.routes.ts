/**
 * PROG2005 - Programming Mobile Systems
 * Assessment 2 - Part 2: Angular Inventory Management System
 * Author: Dexin Kong
 * Student ID: 24832287
 * 
 * App Routes - Defines all application routes
 */

import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { InventoryComponent } from './pages/inventory/inventory.component';
import { SearchComponent } from './pages/search/search.component';
import { PrivacyComponent } from './pages/privacy/privacy.component';
import { HelpComponent } from './pages/help/help.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'inventory', component: InventoryComponent },
  { path: 'search', component: SearchComponent },
  { path: 'privacy', component: PrivacyComponent },
  { path: 'help', component: HelpComponent },
  { path: '**', redirectTo: '', pathMatch: 'full' }  // Wildcard route - redirect to home
];