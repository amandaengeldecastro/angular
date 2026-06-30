import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { SerieService } from '../../../services/serie.service';

@Component({
  selector: 'app-series-form',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './series-form.html',
  styleUrl: './series-form.css',
})
export class SeriesForm implements OnInit {
  private fb = inject(FormBuilder);
  private serieService = inject(SerieService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  editando = signal(false);
  private serieId = signal<number | null>(null);

  form = this.fb.group({
    title:   ['', Validators.required],
    year:    [null as number | null, [Validators.required, Validators.min(1900)]],
    seasons: [null as number | null, [Validators.required, Validators.min(1)]],
    genres:  ['', Validators.required],
    creator: ['', Validators.required],
    actors:  ['', Validators.required],
    plot:    ['', Validators.required],
    rating:  [null as number | null, [Validators.required, Validators.min(0), Validators.max(10)]],
  });

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.serieId.set(id);
      this.editando.set(true);
      this.serieService.getById(id).subscribe(serie => {
        this.form.patchValue({
          ...serie,
          genres: serie.genres.join(', '),
          actors: serie.actors.join(', '),
        });
      });
    }
  }

  salvar(): void {
    if (this.form.invalid) return;
    const valor = this.form.getRawValue();
    const serie = {
      title:   valor.title!,
      year:    Number(valor.year),
      seasons: Number(valor.seasons),
      rating:  Number(valor.rating),
      creator: valor.creator!,
      plot:    valor.plot!,
      genres:  valor.genres!.split(',').map(g => g.trim()),
      actors:  valor.actors!.split(',').map(a => a.trim()),
    };

    const op = this.editando()
      ? this.serieService.update(this.serieId()!, serie)
      : this.serieService.create(serie);

    op.subscribe(() => this.router.navigate(['/series']));
  }

  cancelar(): void {
    this.router.navigate(['/series']);
  }
}
