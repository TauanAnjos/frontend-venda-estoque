import { NgOptimizedImage } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [NgOptimizedImage, FormsModule, HttpClientModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  email = ""
  password = ""

  constructor (
    private authService: AuthService,
    private router: Router
  ){}

  onSubmit(){
    this.authService.login(this.email, this.password).subscribe({
      next: resp => {
        console.log('Login OK', resp.token);
        localStorage.setItem('token', resp.token);
        this.router.navigate(['/home']);
      },

      error: err => console.log('Login ERROR', err)
    });
  }
}
