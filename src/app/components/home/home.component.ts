import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LucideAngularModule} from 'lucide-angular';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgOptimizedImage, LucideAngularModule, RouterOutlet, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  logout(){
  localStorage.removeItem('token');
  location.href = '/'; // volta pro login
}
}
