import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { EstoqueService, EstoqueResponse } from '../../services/estoque.service';

@Component({
  selector: 'app-estoque',
  imports: [CommonModule],
  templateUrl: './estoque.component.html',
  styleUrl: './estoque.component.scss'
})
export class EstoqueComponent implements OnInit{
  estoque: EstoqueResponse[] = [];
  constructor(private estoqueService: EstoqueService){}
  ngOnInit(): void {
      this.listarEstoque();
  }
  listarEstoque(): void{
    this.estoqueService.getEstoque().subscribe({
      next: (dados) => {
        this.estoque = dados
      },
      error: (err) => {
        console.error('Erro ao obter estoque', err);
      }
    });
  }
}
