/**
 * PROG2005 - Programming Mobile Systems
 * Assessment 2 - Part 1: TypeScript Inventory System
 * Author: Dexin Kong
 * Student ID: 24832287
 * Description: TypeScript inventory management system with CRUD operations
 */

interface InventoryItem {
    itemId: string;
    itemName: string;
    category: string;
    quantity: number;
    price: number;
    supplier: string;
    stockStatus: string;
    isPopular: string;
    comment: string;
}

let inventory: InventoryItem[] = [];

const form = document.getElementById('itemForm') as HTMLFormElement;
const inputs = {
    id: document.getElementById('itemId') as HTMLInputElement,
    name: document.getElementById('itemName') as HTMLInputElement,
    category: document.getElementById('category') as HTMLSelectElement,
    quantity: document.getElementById('quantity') as HTMLInputElement,
    price: document.getElementById('price') as HTMLInputElement,
    supplier: document.getElementById('supplier') as HTMLInputElement,
    stock: document.getElementById('stockStatus') as HTMLSelectElement,
    popular: document.getElementById('isPopular') as HTMLSelectElement,
    comment: document.getElementById('comment') as HTMLTextAreaElement,
    editMode: document.getElementById('editMode') as HTMLInputElement
};
const tableBody = document.getElementById('tableBody') as HTMLTableSectionElement;
const msgArea = document.getElementById('messageArea') as HTMLDivElement;

function showMsg(msg: string, type: 'success' | 'error'): void {
    msgArea.textContent = msg;
    msgArea.className = 'message-area ' + type;
    setTimeout(() => msgArea.className = 'message-area', 3000);
}

function validate(): boolean {
    if (inputs.editMode.value !== 'true') {
        const dup = inventory.find(i => i.itemId === inputs.id.value.trim());
        if (dup) { showMsg('Error: Item ID already exists!', 'error'); return false; }
    }
    if (parseInt(inputs.quantity.value) < 0 || parseFloat(inputs.price.value) < 0) {
        showMsg('Error: Quantity and price must be positive!', 'error'); return false;
    }
    return true;
}

function clearForm(): void {
    form.reset();
    inputs.editMode.value = 'false';
    inputs.id.disabled = false;
    document.getElementById('saveBtn')!.textContent = 'Save Item';
}

function render(items: InventoryItem[]): void {
    tableBody.innerHTML = items.length ? '' : '<tr><td colspan="10" style="text-align:center;padding:20px">No items found</td></tr>';
    items.forEach(item => {
        const row = tableBody.insertRow();
        row.innerHTML = `
            <td>${item.itemId}</td><td>${item.itemName}</td><td>${item.category}</td>
            <td>${item.quantity}</td><td>$${item.price.toFixed(2)}</td><td>${item.supplier}</td>
            <td>${item.stockStatus}</td><td>${item.isPopular}</td><td>${item.comment || '-'}</td>
            <td>
                <button class="btn btn-edit" onclick="loadEdit('${item.itemId}')">Edit</button>
                <button class="btn btn-danger" onclick="delItem('${item.itemName}')">Delete</button>
            </td>`;
    });
}

function addItem(): void {
    if (!validate()) return;
    inventory.push({
        itemId: inputs.id.value.trim(),
        itemName: inputs.name.value.trim(),
        category: inputs.category.value,
        quantity: parseInt(inputs.quantity.value),
        price: parseFloat(inputs.price.value),
        supplier: inputs.supplier.value.trim(),
        stockStatus: inputs.stock.value,
        isPopular: inputs.popular.value,
        comment: inputs.comment.value.trim()
    });
    showMsg('Item added!', 'success');
    clearForm();
    render(inventory);
}

function updateItem(): void {
    const idx = inventory.findIndex(i => i.itemName.toLowerCase() === inputs.name.value.toLowerCase());
    if (idx === -1) { showMsg('Error: Item not found!', 'error'); return; }
    inventory[idx] = {
        itemId: inventory[idx].itemId,
        itemName: inputs.name.value.trim(),
        category: inputs.category.value,
        quantity: parseInt(inputs.quantity.value),
        price: parseFloat(inputs.price.value),
        supplier: inputs.supplier.value.trim(),
        stockStatus: inputs.stock.value,
        isPopular: inputs.popular.value,
        comment: inputs.comment.value.trim()
    };
    showMsg('Item updated!', 'success');
    clearForm();
    render(inventory);
}

function delItem(name: string): void {
    if (!confirm(`Delete "${name}"?`)) return;
    inventory = inventory.filter(i => i.itemName.toLowerCase() !== name.toLowerCase());
    showMsg('Item deleted!', 'success');
    render(inventory);
}

(window as any).loadEdit = function(id: string): void {
    const item = inventory.find(i => i.itemId === id);
    if (!item) return;
    inputs.id.value = item.itemId;
    inputs.id.disabled = true;
    inputs.name.value = item.itemName;
    inputs.category.value = item.category;
    inputs.quantity.value = item.quantity.toString();
    inputs.price.value = item.price.toString();
    inputs.supplier.value = item.supplier;
    inputs.stock.value = item.stockStatus;
    inputs.popular.value = item.isPopular;
    inputs.comment.value = item.comment;
    inputs.editMode.value = 'true';
    document.getElementById('saveBtn')!.textContent = 'Update Item';
    showMsg('Edit mode: modify and click Update Item', 'success');
};

function search(): void {
    const term = (document.getElementById('searchInput') as HTMLInputElement).value.toLowerCase();
    const found = inventory.filter(i => i.itemName.toLowerCase().includes(term));
    render(found);
    showMsg(found.length ? `Found ${found.length} item(s)` : 'No items found', found.length ? 'success' : 'error');
}

form.addEventListener('submit', (e) => { e.preventDefault(); inputs.editMode.value === 'true' ? updateItem() : addItem(); });
document.getElementById('clearBtn')!.addEventListener('click', () => { clearForm(); showMsg('Form cleared', 'success'); });
document.getElementById('searchBtn')!.addEventListener('click', search);
document.getElementById('showAllBtn')!.addEventListener('click', () => render(inventory));
document.getElementById('showPopularBtn')!.addEventListener('click', () => render(inventory.filter(i => i.isPopular === 'Yes')));

inventory = [
    { itemId: 'ITEM001', itemName: 'iPhone 15', category: 'Electronics', quantity: 50, price: 999.99, supplier: 'Apple', stockStatus: 'In Stock', isPopular: 'Yes', comment: 'New model' },
    { itemId: 'ITEM002', itemName: 'Office Chair', category: 'Furniture', quantity: 20, price: 299.99, supplier: 'IKEA', stockStatus: 'Low Stock', isPopular: 'No', comment: '' }
];
render(inventory);