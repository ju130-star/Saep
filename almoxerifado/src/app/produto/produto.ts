import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Product {
  id?: number;
  name: string;
  description: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
  variations: any[];
}

interface Movement {
  id?: number;
  productId: number;
  type: string;
  quantity: number;
  date: string;
  user: string;
  reason: string;
}

@Component({
  selector: 'app-prod-reg',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './produto.html',
  styleUrls: ['./produto.css']
})
export class ProdRegComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm: string = '';
  showForm: boolean = false;
  editingProduct: Product | null = null;
  productForm: Product = {
    name: '',
    description: '',
    category: '',
    stock: 0,
    minStock: 0,
    unit: 'unidade',
    variations: []
  };
  showMovementForm: boolean = false;
  movementType: string = 'entrada';
  movementQuantity: number = 0;
  movementDate: string = new Date().toISOString().split('T')[0];
  movementReason: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.http.get<Product[]>('http://localhost:3012/products').subscribe(products => {
      this.products = products;
      this.filteredProducts = products;
    });
  }

  filterProducts() {
    this.filteredProducts = this.products.filter(product =>
      product.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  showAddForm() {
    this.editingProduct = null;
    this.productForm = {
      name: '',
      description: '',
      category: '',
      stock: 0,
      minStock: 0,
      unit: 'unidade',
      variations: []
    };
    this.showForm = true;
  }

  editProduct(product: Product) {
    this.editingProduct = product;
    this.productForm = { ...product };
    this.showForm = true;
  }

  saveProduct() {
    if (this.editingProduct) {
      this.http.put(`http://localhost:3012/products/${this.editingProduct.id}`, this.productForm).subscribe(() => {
        this.loadProducts();
        this.showForm = false;
      });
    } else {
      this.http.post('http://localhost:3012/products', this.productForm).subscribe(() => {
        this.loadProducts();
        this.showForm = false;
      });
    }
  }

  deleteProduct(product: Product) {
    if (product.id && confirm('Tem certeza que deseja excluir este produto?')) {
      this.http.delete(`http://localhost:3012/products/${product.id}`).subscribe(() => {
        this.loadProducts();
      });
    }
  }

  cancelForm() {
    this.showForm = false;
  }

  showMovementFormForProduct(product: Product) {
    this.editingProduct = product;
    this.showMovementForm = true;
    this.movementType = 'entrada';
    this.movementQuantity = 0;
    this.movementDate = new Date().toISOString().split('T')[0];
    this.movementReason = '';
  }

  registerMovement() {
    if (!this.editingProduct || this.movementQuantity <= 0) {
      alert('Selecione um produto e informe uma quantidade válida.');
      return;
    }

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const movement: Movement = {
      productId: this.editingProduct.id!,
      type: this.movementType,
      quantity: this.movementQuantity,
      date: this.movementDate,
      user: currentUser.username,
      reason: this.movementReason
    };

    // Register movement
    this.http.post('http://localhost:3012/movements', movement).subscribe(() => {
      // Update product stock
      const newStock = this.movementType === 'entrada' ?
        this.editingProduct!.stock + this.movementQuantity :
        this.editingProduct!.stock - this.movementQuantity;

      this.http.patch(`http://localhost:3012/products/${this.editingProduct!.id}`, { stock: newStock }).subscribe(() => {
        this.loadProducts();
        this.showMovementForm = false;
        this.editingProduct = null;
      });
    });
  }

  cancelMovementForm() {
    this.showMovementForm = false;
    this.editingProduct = null;
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
