import { Component, inject, signal, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SerieService, Serie } from '../../../services/serie.service';

@Component({
  selector: 'app-series-lancamentos',
  imports: [MatCardModule, MatProgressSpinnerModule],
  templateUrl: './series-lancamentos.html',
  styleUrl: './series-lancamentos.css',
})
export class SeriesLancamentos implements OnInit {
  private serieService = inject(SerieService);

  series = signal<Serie[]>([]);
  carregando = signal(true);

  ngOnInit(): void {
    const anoLimite = new Date().getFullYear() - 1;
    this.serieService.getLancamentos(anoLimite).subscribe({
      next: series => { this.series.set(series); this.carregando.set(false); },
      error: () => this.carregando.set(false),
    });
  }
}
