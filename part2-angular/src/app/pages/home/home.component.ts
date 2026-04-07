/**
 * PROG2005 - Programming Mobile Systems
 * Assessment 2 - Part 2: Angular Inventory Management System
 * Author: Dexin Kong
 * Student ID: 24832287
 * 
 * Home Component - Displays the main landing page
 * Shows app overview, statistics, and navigation to other pages
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InventoryService } from '../../services/inventory.service';

@Component({
    selector: 'app-home',           // HTML tag for this component
    standalone: true,        
    imports: [CommonModule],             // Part of NgModule
    templateUrl: './home.component.html',  // HTML template file
    styleUrls: ['./home.component.css']    // CSS styles file
})
export class HomeComponent implements OnInit {
    
    // Statistics to display on dashboard
    totalItems: number = 0;      // Total number of items in inventory
    popularCount: number = 0;    // Number of popular items
    lowStockCount: number = 0;   // Number of low stock items
    
    // Current date for display
    currentDate: Date = new Date();

    /**
     * Constructor - injects the inventory service
     * @param inventoryService - Service for inventory data operations
     */
    constructor(private inventoryService: InventoryService) {}

    /**
     * Lifecycle hook - called after component initialization
     * Loads inventory statistics when component loads
     */
    ngOnInit(): void {
        this.loadStatistics();
    }

    /**
     * Loads inventory statistics from the service
     */
    private loadStatistics(): void {
        const stats = this.inventoryService.getStatistics();
        this.totalItems = stats.total;
        this.popularCount = stats.popular;
        this.lowStockCount = stats.lowStock;
    }
}