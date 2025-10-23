import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface User {
  id?: number;
  username: string;
  password: string;
  name: string;
}

@Component({
  selector: 'app-usuario',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './usuario.html',
  styleUrls: ['./usuario.css'],
})
export class UserRegComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  searchTerm: string = '';
  showForm: boolean = false;
  editingUser: User | null = null;
  userForm: User = {
    username: '',
    password: '',
    name: ''
  };

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.http.get<User[]>('http://localhost:3012/users').subscribe(users => {
      this.users = users;
      this.filteredUsers = users;
    });
  }

  filterUsers() {
    this.filteredUsers = this.users.filter(user =>
      user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  showAddForm() {
    this.editingUser = null;
    this.userForm = {
      username: '',
      password: '',
      name: ''
    };
    this.showForm = true;
  }

  editUser(user: User) {
    this.editingUser = user;
    this.userForm = { ...user };
    this.showForm = true;
  }

  saveUser() {
    if (this.editingUser) {
      this.http.put(`http://localhost:3012/users/${this.editingUser.id}`, this.userForm).subscribe(() => {
        this.loadUsers();
        this.showForm = false;
      });
    } else {
      this.http.post('http://localhost:3012/users', this.userForm).subscribe(() => {
        this.loadUsers();
        this.showForm = false;
      });
    }
  }

  deleteUser(user: User) {
    if (user.id && confirm('Tem certeza que deseja excluir este usuário?')) {
      this.http.delete(`http://localhost:3012/users/${user.id}`).subscribe(() => {
        this.loadUsers();
      });
    }
  }

  cancelForm() {
    this.showForm = false;
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
