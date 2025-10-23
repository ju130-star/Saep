import { Component, OnInit } from '@angular/core';
// Importa os decoradores e interfaces do Angular necessários para criar um componente e executar código na inicialização.

import { Router } from '@angular/router';
// Importa o Router para navegação entre páginas do Angular.

import { CommonModule } from '@angular/common';
// Importa o CommonModule, que fornece diretivas comuns como *ngIf e *ngFor.

@Component({
  selector: 'app-inicio',
  // Define o seletor do componente, usado como tag HTML: <app-inicio></app-inicio>

  standalone: true,
  // Indica que este componente é independente, não precisa ser declarado em um módulo

  imports: [CommonModule],
  // Importa módulos adicionais necessários pelo componente (no caso, CommonModule para diretivas comuns)

  templateUrl: './inicio.component.html',
  // Define o caminho do arquivo HTML que representa a view do componente

  styleUrls: ['./inicio.component.css'],
  // Define o caminho do arquivo CSS que estiliza este componente
})
export class InicioComponent implements OnInit {
  currentUser: any;
  // Variável para armazenar os dados do usuário atualmente logado

  constructor(private router: Router) {}
  // Construtor que injeta o serviço Router, permitindo navegação entre páginas

  ngOnInit() {
    // Método executado automaticamente quando o componente é inicializado
    const user = localStorage.getItem('currentUser');
    // Busca no localStorage se existe um usuário armazenado

    if (user) {
      this.currentUser = JSON.parse(user);
      // Se encontrar, converte o JSON para objeto e armazena em currentUser
    } else {
      this.router.navigate(['/login']);
      // Se não encontrar, redireciona o usuário para a página de login
    }
  }

  logout() {
    localStorage.removeItem('currentUser');
    // Remove os dados do usuário do localStorage ao fazer logout
    this.router.navigate(['/login']);
    // Redireciona para a página de login
  }

  navigateToProduto() {
    this.router.navigate(['/produto']);
    // Navega para a página de cadastro de produtos
  }

  navigateToEstoque() {
    this.router.navigate(['/estoque']);
    // Navega para a página de gestão de estoque
  }
}
