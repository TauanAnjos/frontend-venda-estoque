import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface EstoqueResponse {
  id: number;
  nome: string;
  quantidade: number;
}

@Injectable({
  providedIn: 'root'
})
export class EstoqueService {
  private baseUrl = 'http://localhost:8080/estoque';
  constructor(private httpClient: HttpClient) { }

  getEstoque(): Observable<EstoqueResponse[]> {
    const token = localStorage.getItem('token');
    const headers = {'Authorization': `Bearer ${token}`}
    return this.httpClient.get<EstoqueResponse[]>(this.baseUrl, {headers})
  }
}
