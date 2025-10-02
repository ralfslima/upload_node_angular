import { Component } from '@angular/core';
import { Upload } from '../upload';

@Component({
  selector: 'app-componente',
  imports: [],
  templateUrl: './componente.html',
  styleUrl: './componente.css'
})
export class Componente {

  // Variáveis
  arquivoSelecionado: File | null = null; // Armazena um dado do tipo arquivo. 
  mensagem = ''; // Exibe uma mensagem para informar se o upload foi realizado ou não.

  // Constutor
  constructor(private upload: Upload) {}

  // Método utilizado para obter o arquivo ao selecionar
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      this.arquivoSelecionado = input.files[0];
      this.mensagem = '';
    }
  }

  // Método responsável por executar o envio do arquivo
  enviarArquivo() {
    // Caso não haja arquivo selecionado
    if (!this.arquivoSelecionado) return;

    // Executa o serviço responsável pelo upload
    this.upload.enviarArquivo(this.arquivoSelecionado).subscribe({
      next: (res) => (this.mensagem = res.mensagem),
      error: () => (this.mensagem = 'Erro ao enviar arquivo!'),
    });
  }

}
