/**
 * PROG2005 - Programming Mobile Systems
 * Assessment 2 - Part 2: Angular Inventory Management System
 * Author: Dexin Kong
 * Student ID: 24832287
 * 
 * Home Component - Landing page with statistics
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InventoryService } from '../../services/inventory.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  totalItems: number = 0;
  popularCount: number = 0;
  lowStockCount: number = 0;

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    const stats = this.inventoryService.getStatistics();
    this.totalItems = stats.total;
    this.popularCount = stats.popular;
    this.lowStockCount = stats.lowStock;
  }
}