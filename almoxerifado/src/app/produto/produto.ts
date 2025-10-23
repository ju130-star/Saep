import { Component, OnInit } from '@angular/core';
// Importa Component para criar um componente e OnInit para executar código ao inicializar

import { Router } from '@angular/router';
// Importa Router para navegação entre páginas

import { HttpClient } from '@angular/common/http';
// Importa HttpClient para fazer requisições HTTP (GET, POST, PUT, DELETE, PATCH)

import { FormsModule } from '@angular/forms';
// Importa FormsModule para usar ngModel em formulários

import { CommonModule } from '@angular/common';
// Importa CommonModule para diretivas comuns como *ngIf e *ngFor

// Interface para representar um produto
interface Product {
  id?: number;
  name: string;
  description: string;
  category: string;
  stock: number; // Quantidade atual em estoque
  minStock: number; // Estoque mínimo
  unit: string; // Unidade de medida
  variations: any[]; // Variações do produto, se houver
}

// Interface para representar uma movimentação de estoque
interface Movement {
  id?: number;
  productId: number; // ID do produto
  type: string; // Tipo: 'entrada' ou 'saída'
  quantity: number; // Quantidade movimentada
  date: string; // Data da movimentação
  user: string; // Usuário que registrou
  reason: string; // Motivo da movimentação
}

@Component({
  selector: 'app-prod-reg',
  // Tag HTML do componente: <app-prod-reg>

  standalone: true,
  // Componente independente

  imports: [FormsModule, CommonModule],
  // Módulos necessários para formulários e diretivas

  templateUrl: './produto.html',
  // Arquivo HTML do componente

  styleUrls: ['./produto.css'],
  // Arquivo CSS do componente
})
export class ProdRegComponent implements OnInit {
  products: Product[] = [];
  // Lista completa de produtos carregados da API

  filteredProducts: Product[] = [];
  // Lista filtrada de produtos para exibir na pesquisa

  searchTerm: string = '';
  // Termo digitado pelo usuário para filtrar produtos

  showForm: boolean = false;
  // Controla se o formulário de adicionar/editar produto está visível

  editingProduct: Product | null = null;
  // Armazena o produto que está sendo editado, ou null se for novo

  productForm: Product = {
    // Objeto que liga o formulário de produto
    name: '',
    description: '',
    category: '',
    stock: 0,
    minStock: 0,
    unit: 'unidade',
    variations: [],
  };

  showMovementForm: boolean = false;
  // Controla se o formulário de movimentação de estoque está visível

  movementType: string = 'entrada';
  // Tipo de movimentação: 'entrada' ou 'saída'

  movementQuantity: number = 0;
  // Quantidade movimentada

  movementDate: string = new Date().toISOString().split('T')[0];
  // Data da movimentação, formatada como YYYY-MM-DD

  movementReason: string = '';
  // Motivo da movimentação

  constructor(private http: HttpClient, private router: Router) {}
  // Injeta HttpClient para requisições e Router para navegação

  ngOnInit() {
    this.loadProducts();
    // Ao iniciar o componente, carrega os produtos do servidor
  }

  loadProducts() {
    // Requisição GET para buscar produtos
    this.http.get<Product[]>('http://localhost:3012/products').subscribe((products) => {
      this.products = products;
      this.filteredProducts = products;
      // Inicialmente, lista filtrada é igual à lista completa
    });
  }

  filterProducts() {
    // Filtra produtos com base no termo de pesquisa
    this.filteredProducts = this.products.filter((product) =>
      product.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  showAddForm() {
    // Prepara formulário para adicionar novo produto
    this.editingProduct = null;
    this.productForm = {
      name: '',
      description: '',
      category: '',
      stock: 0,
      minStock: 0,
      unit: 'unidade',
      variations: [],
    };
    this.showForm = true;
  }

  editProduct(product: Product) {
    // Prepara formulário para editar produto existente
    this.editingProduct = product;
    this.productForm = { ...product };
    this.showForm = true;
  }

  saveProduct() {
    // Salva produto (adiciona ou atualiza)
    if (this.editingProduct) {
      // Atualiza produto existente (PUT)
      this.http
        .put(`http://localhost:3012/products/${this.editingProduct.id}`, this.productForm)
        .subscribe(() => {
          this.loadProducts(); // Recarrega produtos
          this.showForm = false; // Fecha formulário
        });
    } else {
      // Adiciona novo produto (POST)
      this.http.post('http://localhost:3012/products', this.productForm).subscribe(() => {
        this.loadProducts();
        this.showForm = false;
      });
    }
  }

  deleteProduct(product: Product) {
    // Exclui produto após confirmação
    if (product.id && confirm('Tem certeza que deseja excluir este produto?')) {
      this.http.delete(`http://localhost:3012/products/${product.id}`).subscribe(() => {
        this.loadProducts();
      });
    }
  }

  cancelForm() {
    // Cancela formulário de adicionar/editar
    this.showForm = false;
  }

  showMovementFormForProduct(product: Product) {
    // Exibe formulário de movimentação para um produto específico
    this.editingProduct = product;
    this.showMovementForm = true;
    this.movementType = 'entrada';
    this.movementQuantity = 0;
    this.movementDate = new Date().toISOString().split('T')[0];
    this.movementReason = '';
  }

  registerMovement() {
    // Registra entrada ou saída de produto
    if (!this.editingProduct || this.movementQuantity <= 0) {
      alert('Selecione um produto e informe uma quantidade válida.');
      return;
    }

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    // Obtém o usuário logado

    const movement: Movement = {
      productId: this.editingProduct.id!,
      type: this.movementType,
      quantity: this.movementQuantity,
      date: this.movementDate,
      user: currentUser.username,
      reason: this.movementReason,
    };

    // Envia movimentação para o servidor
    this.http.post('http://localhost:3012/movements', movement).subscribe(() => {
      // Atualiza o estoque do produto
      const newStock =
        this.movementType === 'entrada'
          ? this.editingProduct!.stock + this.movementQuantity
          : this.editingProduct!.stock - this.movementQuantity;

      this.http
        .patch(`http://localhost:3012/products/${this.editingProduct!.id}`, { stock: newStock })
        .subscribe(() => {
          this.loadProducts();
          this.showMovementForm = false;
          this.editingProduct = null;
        });
    });
  }

  cancelMovementForm() {
    // Cancela formulário de movimentação
    this.showMovementForm = false;
    this.editingProduct = null;
  }

  goBack() {
    // Navega de volta para a home
    this.router.navigate(['/inicio']);
  }
}
