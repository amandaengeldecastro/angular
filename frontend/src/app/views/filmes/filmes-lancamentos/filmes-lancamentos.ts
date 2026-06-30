import { Component, inject, signal, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FilmeService, Filme } from '../../../services/filme.service';

@Component({
  selector: 'app-filmes-lancamentos',
  imports: [MatCardModule, MatProgressSpinnerModule],
  templateUrl: './filmes-lancamentos.html',
  styleUrl: './filmes-lancamentos.css',
})
export class FilmesLancamentos implements OnInit {
  private filmeService = inject(FilmeService);

  filmes = signal<Filme[]>([]);
  carregando = signal(true);

  ngOnInit(): void {
    const anoLimite = new Date().getFullYear() - 1;
    this.filmeService.getLancamentos(anoLimite).subscribe({
      next: filmes => { this.filmes.set(filmes); this.carregando.set(false); },
      error: () => this.carregando.set(false),
    });
  }
}
