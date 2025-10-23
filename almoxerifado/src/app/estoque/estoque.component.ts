import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Produto {
  id: number;
  name: string;
  description: string;
  category: string;
  Estoque: number;
  minEstoque: number;
  unit: string;
  variations: any[];
}

interface Movement {
  id?: number;
  ProdutoId: number;
  type: string;
  quantity: number;
  date: string;
  user: string;
  reason: string;
}

@Component({
  selector: 'app-estoque',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './estoque.component.html',
  styleUrls: ['./estoque.component.css'],
})
export class EstoqueComponent implements OnInit {
  produtoloadproduto: Produto[] = [];
  movements: Movement[] = [];
  selectedProduto: Produto | null = null;
  movementType: string = 'entrada';
  quantity: number = 0;
  movementDate: string = new Date().toISOString().split('T')[0];
  reason: string = '';
  alertMessage: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadproduto();
    this.loadMovements();
  }

  // Carrega produtos e já ordena pelo nome
  loadproduto() {
    this.http
      .get<Produto[]>('http://localhost:3012/produtoloadproduto')
      .subscribe((produtoloadproduto) => {
        this.produtoloadproduto = produtoloadproduto.sort((a, b) => a.name.localeCompare(b.name));
      });
  }

  // Carrega movimentações e ordena por data decrescente
  loadMovements() {
    this.http.get<Movement[]>('http://localhost:3012/movements').subscribe((movements) => {
      this.movements = movements.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    });
  }

  // Retorna produtos sempre em ordem alfabética
  get produtos(): Produto[] {
    return this.produtoloadproduto.sort((a, b) => a.name.localeCompare(b.name));
  }

  selectProduto(produto: Produto) {
    this.selectedProduto = produto;
    this.alertMessage = '';
  }

  registerMovement() {
    if (!this.selectedProduto || this.quantity <= 0) {
      alert('Selecione um produto e informe uma quantidade válida.');
      return;
    }

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

    const movement: Movement = {
      ProdutoId: this.selectedProduto!.id,
      type: this.movementType,
      quantity: this.quantity,
      date: this.movementDate,
      user: currentUser.username,
      reason: this.reason,
    };

    this.http.post('http://localhost:3012/movements', movement).subscribe(() => {
      const newEstoque =
        this.movementType === 'entrada'
          ? this.selectedProduto!.Estoque + this.quantity
          : this.selectedProduto!.Estoque - this.quantity;

      this.http
        .patch(`http://localhost:3012/produtoloadproduto/${this.selectedProduto!.id}`, {
          Estoque: newEstoque,
        })
        .subscribe(() => {
          this.loadproduto();
          this.loadMovements();
          this.selectedProduto = null;
          this.quantity = 0;
          this.reason = '';

          // Alerta estoque baixo
          if (newEstoque <= this.selectedProduto!.minEstoque) {
            this.alertMessage = `Alerta: Estoque baixo para ${
              this.selectedProduto!.name
            }. Estoque atual: ${newEstoque}`;
          }
        });
    });
  }

  getProdutoName(id: number): string {
    const produto = this.produtoloadproduto.find((p) => p.id === id);
    return produto ? produto.name : 'Produto não encontrado';
  }

  // Botão Voltar
  goBack() {
    this.router.navigate(['/inicio']); // Ajuste para a rota correta da tela inicial
  }
}
