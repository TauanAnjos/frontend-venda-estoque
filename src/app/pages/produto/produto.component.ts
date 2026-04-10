import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ProdutoService, ProdutoResponse } from '../../services/produto.service';

@Component({
  selector: 'app-produto',
  imports: [CommonModule],
  templateUrl: './produto.component.html',
  styleUrl: './produto.component.scss'
})
export class ProdutoComponent implements OnInit{
  produtos: ProdutoResponse[] = [];

  constructor(private produtoService: ProdutoService){}

  ngOnInit(): void {
      this.listar();
  }
  listar(): void{
    this.produtoService.getProdutos().subscribe({
      next: (dados) => {
        this.produtos = dados;
      },
      error: (err) => console.error('Erro ao buscar produtos', err)
    })
  }
}
