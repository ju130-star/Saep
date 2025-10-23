import { Component } from '@angular/core';
// Importa o decorador Component para criar componentes no Angular

import { Router } from '@angular/router';
// Importa o Router para permitir navegação entre páginas

import { HttpClient } from '@angular/common/http';
// Importa o HttpClient para realizar requisições HTTP (GET, POST, etc.)

import { FormsModule } from '@angular/forms';
// Importa FormsModule para utilizar ngModel em formulários

import { CommonModule } from '@angular/common';
// Importa CommonModule para usar diretivas comuns como *ngIf e *ngFor

import { RouterModule } from '@angular/router';
// Importa RouterModule para utilizar diretivas de roteamento (como [routerLink])

@Component({
  selector: 'app-login',
  // Define o seletor do componente, usado como <app-login></app-login>

  standalone: true,
  // Indica que o componente é independente, sem necessidade de ser declarado em um módulo

  imports: [FormsModule, CommonModule, RouterModule],
  // Importa os módulos necessários para este componente funcionar

  templateUrl: './login.component.html',
  // Define o arquivo HTML que contém a view do componente

  styleUrls: ['./login.component.css'],
  // Define o arquivo CSS que estiliza o componente
})
export class LoginComponent {
  username: string = '';
  // Variável para armazenar o nome de usuário digitado no formulário

  password: string = '';
  // Variável para armazenar a senha digitada no formulário

  errorMessage: string = '';
  // Variável para armazenar mensagens de erro, como login inválido ou falha na conexão

  constructor(private http: HttpClient, private router: Router) {}
  // Construtor que injeta o HttpClient (para acessar API) e Router (para navegação)

  onLogin() {
    // Método chamado quando o usuário clica em "Entrar"
    this.http.get<any[]>('http://localhost:3012/users').subscribe(
      (users) => {
        // Faz uma requisição GET para buscar todos os usuários cadastrados

        const user = users.find(
          (u) => u.username === this.username && u.password === this.password
        );
        // Procura na lista de usuários um que tenha o mesmo username e password que o informado

        if (user) {
          localStorage.setItem('currentUser', JSON.stringify(user));
          // Se encontrar, salva os dados do usuário no localStorage

          this.router.navigate(['/inicio']);
          // Navega para a página inicial do sistema
        } else {
          this.errorMessage = 'Usuário ou senha inválidos';
          // Se não encontrar, exibe mensagem de erro
        }
      },
      (error) => {
        this.errorMessage = 'Erro ao conectar ao servidor';
        // Caso ocorra algum erro na requisição HTTP, exibe mensagem de erro
      }
    );
  }

  goToRegister() {
    this.router.navigate(['/register']);
    // Método chamado para navegar para a página de registro
  }
}
