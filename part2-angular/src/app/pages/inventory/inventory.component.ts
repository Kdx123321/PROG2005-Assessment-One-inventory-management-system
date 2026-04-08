/**
 * PROG2005 - Programming Mobile Systems
 * Assessment 2 - Part 2: Angular Inventory Management System
 * Author: Dexin Kong
 * Student ID: 24832287
 * 
 * Inventory Component - Main inventory management page with CRUD operations
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryService, InventoryItem } from '../../services/inventory.service';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.css']
})
export class InventoryComponent implements OnInit {
  
  allItems: InventoryItem[] = [];
  popularItems: InventoryItem[] = [];
  
  // Form data - using field names that match the service
  formData: InventoryItem = {
    itemId: '',
    itemName: '',
    category: 'Electronics',
    quantity: 0,
    price: 0,
    supplier: '',
    stockStatus: 'In Stock',
    isPopular: 'No',
    comment: ''
  };
  
  searchTerm: string = '';
  selectedItem: InventoryItem | null = null;
  showAddForm: boolean = false;
  showEditSection: boolean = false;
  message: string = '';
  messageType: string = '';
  
  categories: string[] = ['Electronics', 'Furniture', 'Clothing', 'Tools', 'Miscellaneous'];
  stockStatuses: string[] = ['In Stock', 'Low Stock', 'Out of Stock'];
  popularOptions: string[] = ['Yes', 'No'];

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.allItems = this.inventoryService.getAllItems();
    this.popularItems = this.inventoryService.getPopularItems();
  }

  showSuccessMessage(msg: string): void {
    this.message = msg;
    this.messageType = 'success';
    setTimeout(() => { this.message = ''; }, 3000);
  }

  showErrorMessage(msg: string): void {
    this.message = msg;
    this.messageType = 'error';
    setTimeout(() => { this.message = ''; }, 3000);
  }

  resetForm(): void {
    this.formData = {
      itemId: '',
      itemName: '',
      category: 'Electronics',
      quantity: 0,
      price: 0,
      supplier: '',
      stockStatus: 'In Stock',
      isPopular: 'No',
      comment: ''
    };
    this.showAddForm = false;
  }

  addItem(): void {
    // Validation
    if (!this.formData.itemId || !this.formData.itemName || !this.formData.supplier) {
      this.showErrorMessage('Please fill in all required fields');
      return;
    }
    
    if (this.formData.quantity < 0 || this.formData.price < 0) {
      this.showErrorMessage('Quantity and price cannot be negative');
      return;
    }
    
    const result = this.inventoryService.addItem({...this.formData});
    if (result.success) {
      this.showSuccessMessage(result.message);
      this.loadData();
      this.resetForm();
    } else {
      this.showErrorMessage(result.message);
    }
  }

  searchItem(): void {
    if (!this.searchTerm.trim()) {
      this.showErrorMessage('Please enter an item name');
      return;
    }
    
    // Find item by name from all items
    const item = this.allItems.find(i => i.itemName.toLowerCase() === this.searchTerm.toLowerCase());
    if (item) {
      this.selectedItem = {...item};
      this.showEditSection = true;
      this.showSuccessMessage('Item found');
    } else {
      this.selectedItem = null;
      this.showEditSection = false;
      this.showErrorMessage('Item not found');
    }
  }

  updateItem(): void {
    if (!this.selectedItem) return;
    
    const result = this.inventoryService.updateItemByName(this.searchTerm, {
      itemName: this.selectedItem.itemName,
      category: this.selectedItem.category,
      quantity: this.selectedItem.quantity,
      price: this.selectedItem.price,
      supplier: this.selectedItem.supplier,
      stockStatus: this.selectedItem.stockStatus,
      isPopular: this.selectedItem.isPopular,
      comment: this.selectedItem.comment
    });
    
    if (result.success) {
      this.showSuccessMessage(result.message);
      this.loadData();
      this.clearEditSection();
    } else {
      this.showErrorMessage(result.message);
    }
  }

  deleteItem(): void {
    if (!this.selectedItem) return;
    
    const confirmDelete = confirm(`Are you sure you want to delete "${this.selectedItem.itemName}"?`);
    if (confirmDelete) {
      const result = this.inventoryService.deleteItemByName(this.searchTerm);
      if (result.success) {
        this.showSuccessMessage(result.message);
        this.loadData();
        this.clearEditSection();
      } else {
        this.showErrorMessage(result.message);
      }
    }
  }

  clearEditSection(): void {
    this.searchTerm = '';
    this.selectedItem = null;
    this.showEditSection = false;
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    if (!this.showAddForm) {
      this.resetForm();
    }
  }
}