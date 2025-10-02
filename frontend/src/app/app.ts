import { Component, signal } from '@angular/core';
import { Componente } from "./componente/componente";

@Component({
  selector: 'app-root',
  imports: [Componente],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
