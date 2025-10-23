import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  onLogin() {
    this.http.get<any[]>('http://localhost:3012/users').subscribe(users => {
      const user = users.find(u => u.username === this.username && u.password === this.password);
      if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.router.navigate(['/home']);
      } else {
        this.errorMessage = 'Usuário ou senha inválidos';
      }
    }, error => {
      this.errorMessage = 'Erro ao conectar ao servidor';
    });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
