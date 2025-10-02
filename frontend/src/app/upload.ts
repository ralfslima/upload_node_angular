import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Upload {
  
  // URL da API
  private apiUrl = 'http://localhost:3000/upload';

  // Construtor
  constructor(private http: HttpClient) {}

  // Método para realizar o upload de arquivos
  enviarArquivo(arquivo: File): Observable<{ mensagem: string }> {
    const formData = new FormData();
    formData.append('arquivo', arquivo); // o nome 'arquivo' deve coincidir com o do backend

    return this.http.post<{ mensagem: string }>(this.apiUrl, formData);
  }

}
