import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface ProdutoResponse {
  id: number;
  nome: string;
  valorAtual: number
}

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  private baseUrl = 'http://localhost:8080/produto';

  constructor(private httpCliente: HttpClient) {
  }

  getProdutos(): Observable<ProdutoResponse[]>{
    const token = localStorage.getItem('token');
    const headers = { 'Authorization': `Bearer ${token}` };
    return this.httpCliente.get<ProdutoResponse[]>(this.baseUrl, {headers});
  }
}
