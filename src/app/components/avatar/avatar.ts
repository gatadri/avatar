import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [],
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
})
export class AvatarComponent {
colorFondo = signal<string>('#3498db');
tamano = signal<number>(150);
tieneLentes = signal<boolean>(false);
tipoExpresion = signal<number>(1);
nombreAvatar = signal<string>('Mi Avatar');
estaGirando = signal<boolean>(false);

cambiarColor(event: Event): void {
  const input = event.target as HTMLInputElement;
  this.colorFondo.set(input.value);
}

cambiarTamano(event: Event): void {
  const input = event.target as HTMLInputElement;
  this.tamano.set(parseInt(input.value));
}

toggleLentes(): void {
  this.tieneLentes.update(flag => !flag);
}

setExpresion(tipo: number): void {
  this.tipoExpresion.set(tipo);
}

guardarNombre(event: Event): void {
  const input = event.target as HTMLInputElement;
  this.nombreAvatar.set(input.value);
}

toggleGiro(): void {
  this.estaGirando.update(flag => !flag);
}

}