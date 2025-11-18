import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UsuariosListComponent } from './components/usuarios-list/usuarios-list.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UsuariosListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('consumo-api-angular');
}
