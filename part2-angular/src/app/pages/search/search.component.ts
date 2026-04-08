/**
 * PROG2005 - Programming Mobile Systems
 * Assessment 2 - Part 2: Angular Inventory Management System
 * Author: Dexin Kong
 * Student ID: 24832287
 * 
 * Search Component - Provides item search and filter functionality
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryService, InventoryItem } from '../../services/inventory.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
  searchTerm: string = '';
  selectedCategory: string = 'All';
  searchResults: InventoryItem[] = [];
  hasSearched: boolean = false;

  categories: string[] = ['All', 'Electronics', 'Furniture', 'Clothing', 'Tools', 'Miscellaneous'];

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.loadAllItems();
  }

  loadAllItems(): void {
    this.searchResults = this.inventoryService.getAllItems();
  }

  searchItems(): void {
    this.hasSearched = true;
    let items = this.inventoryService.getAllItems();
    
    // Filter by search term (item name)
    if (this.searchTerm.trim()) {
      items = items.filter(item => 
        item.itemName.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    
    // Filter by category
    if (this.selectedCategory !== 'All') {
      items = items.filter(item => item.category === this.selectedCategory);
    }
    
    this.searchResults = items;
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.selectedCategory = 'All';
    this.searchResults = this.inventoryService.getAllItems();
    this.hasSearched = false;
  }
}