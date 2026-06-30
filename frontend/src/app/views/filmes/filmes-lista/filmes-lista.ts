import { Component, inject, signal, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FilmeService, Filme } from '../../../services/filme.service';

@Component({
  selector: 'app-filmes-lista',
  imports: [MatCardModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  templateUrl: './filmes-lista.html',
  styleUrl: './filmes-lista.css',
})
export class FilmesLista implements OnInit {
  private filmeService = inject(FilmeService);
  private router = inject(Router);

  filmes = signal<Filme[]>([]);
  carregando = signal(true);

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.carregando.set(true);
    this.filmeService.getAll().subscribe({
      next: filmes => { this.filmes.set(filmes); this.carregando.set(false); },
      error: () => this.carregando.set(false),
    });
  }

  novo(): void { this.router.navigate(['/filmes/novo']); }
  editar(id: number): void { this.router.navigate(['/filmes', id, 'editar']); }

  deletar(id: number): void {
    if (!confirm('Deseja remover este filme?')) return;
    this.filmeService.delete(id).subscribe(() => this.carregar());
  }
}
