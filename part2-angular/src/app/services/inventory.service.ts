/**
 * PROG2005 - Programming Mobile Systems
 * Assessment 2 - Part 2: Angular Inventory Management System
 * Author: Dexin Kong
 * Student ID: 24832287
 * 
 * Inventory Service - Manages all inventory data operations
 * Provides CRUD operations, data persistence, and search functionality
 */

import { Injectable } from '@angular/core';

// Inventory item data structure
export interface InventoryItem {
    itemId: string;      // Unique identifier for each item
    itemName: string;    // Name of the item
    category: string;    // Item category (Electronics, Furniture, etc.)
    quantity: number;    // Stock quantity
    price: number;       // Item price in dollars
    supplier: string;    // Supplier company name
    stockStatus: string; // In Stock, Low Stock, or Out of Stock
    isPopular: string;   // Yes or No
    comment: string;     // Optional comment field
}

@Injectable({
    providedIn: 'root'  // Makes this service available throughout the application
})
export class InventoryService {
    
    // Private array to store inventory items in memory
    private inventory: InventoryItem[] = [];
    
    // Key used for sessionStorage persistence
    private readonly STORAGE_KEY: string = 'inventory_data';

    /**
     * Constructor - loads initial data when service is instantiated
     */
    constructor() {
        this.loadInitialData();
    }

    /**
     * Loads initial sample data if no data exists in sessionStorage
     */
    private loadInitialData(): void {
        // Sample inventory data for demonstration
        const sampleData: InventoryItem[] = [
            { 
                itemId: 'ITEM001', 
                itemName: 'iPhone 15', 
                category: 'Electronics', 
                quantity: 50, 
                price: 999.99, 
                supplier: 'Apple', 
                stockStatus: 'In Stock', 
                isPopular: 'Yes', 
                comment: 'New model' 
            },
            { 
                itemId: 'ITEM002', 
                itemName: 'Office Chair', 
                category: 'Furniture', 
                quantity: 20, 
                price: 299.99, 
                supplier: 'IKEA', 
                stockStatus: 'Low Stock', 
                isPopular: 'No', 
                comment: '' 
            },
            { 
                itemId: 'ITEM003', 
                itemName: 'Hammer', 
                category: 'Tools', 
                quantity: 100, 
                price: 15.99, 
                supplier: 'Stanley', 
                stockStatus: 'In Stock', 
                isPopular: 'No', 
                comment: '' 
            }
        ];

        // Check if data exists in storage, if not, use sample data
        const savedData = sessionStorage.getItem(this.STORAGE_KEY);
        if (savedData) {
            this.inventory = JSON.parse(savedData);
        } else {
            this.inventory = sampleData;
            this.saveToStorage();
        }
    }

    /**
     * Saves current inventory data to sessionStorage
     * Data persists only within the current browser session
     */
    private saveToStorage(): void {
        sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.inventory));
    }

    /**
     * Loads inventory data from sessionStorage
     * Ensures data is up-to-date across components
     */
    private loadFromStorage(): void {
        const saved = sessionStorage.getItem(this.STORAGE_KEY);
        if (saved) {
            this.inventory = JSON.parse(saved);
        }
    }

    /**
     * Retrieves all inventory items
     * @returns Array of all inventory items
     */
    getAllItems(): InventoryItem[] {
        this.loadFromStorage();
        return [...this.inventory];  // Return a copy to prevent direct mutation
    }

    /**
     * Retrieves all popular items (isPopular === 'Yes')
     * @returns Array of popular items
     */
    getPopularItems(): InventoryItem[] {
        this.loadFromStorage();
        return this.inventory.filter(item => item.isPopular === 'Yes');
    }

    /**
     * Searches items by name (case-insensitive partial match)
     * @param term - The search term to look for in item names
     * @returns Array of items matching the search term
     */
    searchItems(term: string): InventoryItem[] {
        this.loadFromStorage();
        if (!term.trim()) {
            return this.getAllItems();
        }
        const searchTerm = term.toLowerCase().trim();
        return this.inventory.filter(item => 
            item.itemName.toLowerCase().includes(searchTerm)
        );
    }

    /**
     * Adds a new item to the inventory
     * @param item - The item to add
     * @returns Object with success flag and message
     */
    addItem(item: InventoryItem): { success: boolean; message: string } {
        // Validate unique ID
        if (this.inventory.some(i => i.itemId === item.itemId)) {
            return { success: false, message: 'Error: Item ID already exists!' };
        }
        
        // Add item and save to storage
        this.inventory.push(item);
        this.saveToStorage();
        return { success: true, message: 'Success: Item added successfully!' };
    }

    /**
     * Updates an existing item by its name
     * @param currentName - Current name of the item to update
     * @param updatedData - Partial object containing fields to update
     * @returns Object with success flag and message
     */
    updateItemByName(currentName: string, updatedData: Partial<InventoryItem>): { success: boolean; message: string } {
        const index = this.inventory.findIndex(item => 
            item.itemName.toLowerCase() === currentName.toLowerCase()
        );
        
        if (index === -1) {
            return { success: false, message: 'Error: Item not found!' };
        }
        
        // Preserve the original ID (IDs cannot be changed)
        updatedData.itemId = this.inventory[index].itemId;
        
        // Merge existing item with updates
        this.inventory[index] = { ...this.inventory[index], ...updatedData };
        this.saveToStorage();
        return { success: true, message: 'Success: Item updated successfully!' };
    }

    /**
     * Deletes an item by its name
     * @param name - Name of the item to delete
     * @returns Object with success flag and message
     */
    deleteItemByName(name: string): { success: boolean; message: string } {
        const index = this.inventory.findIndex(item => 
            item.itemName.toLowerCase() === name.toLowerCase()
        );
        
        if (index === -1) {
            return { success: false, message: 'Error: Item not found!' };
        }
        
        this.inventory.splice(index, 1);
        this.saveToStorage();
        return { success: true, message: 'Success: Item deleted successfully!' };
    }

    /**
     * Checks if an ID is unique (not already in use)
     * @param id - The ID to check
     * @returns True if ID is unique, false otherwise
     */
    isIdUnique(id: string): boolean {
        return !this.inventory.some(item => item.itemId === id);
    }

    /**
     * Gets statistics about the current inventory
     * @returns Object containing total, popular, and low stock counts
     */
    getStatistics(): { total: number; popular: number; lowStock: number } {
        this.loadFromStorage();
        return {
            total: this.inventory.length,
            popular: this.inventory.filter(item => item.isPopular === 'Yes').length,
            lowStock: this.inventory.filter(item => item.stockStatus === 'Low Stock').length
        };
    }
}