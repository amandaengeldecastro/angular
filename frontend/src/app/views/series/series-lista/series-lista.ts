import { Component, inject, signal, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SerieService, Serie } from '../../../services/serie.service';

@Component({
  selector: 'app-series-lista',
  imports: [MatCardModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  templateUrl: './series-lista.html',
  styleUrl: './series-lista.css',
})
export class SeriesLista implements OnInit {
  private serieService = inject(SerieService);
  private router = inject(Router);

  series = signal<Serie[]>([]);
  carregando = signal(true);

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.carregando.set(true);
    this.serieService.getAll().subscribe({
      next: series => { this.series.set(series); this.carregando.set(false); },
      error: () => this.carregando.set(false),
    });
  }

  nova(): void { this.router.navigate(['/series/nova']); }
  editar(id: number): void { this.router.navigate(['/series', id, 'editar']); }

  deletar(id: number): void {
    if (!confirm('Deseja remover esta série?')) return;
    this.serieService.delete(id).subscribe(() => this.carregar());
  }
}
