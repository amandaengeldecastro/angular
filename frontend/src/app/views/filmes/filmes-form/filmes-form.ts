import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FilmeService } from '../../../services/filme.service';

@Component({
  selector: 'app-filmes-form',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './filmes-form.html',
  styleUrl: './filmes-form.css',
})
export class FilmesForm implements OnInit {
  private fb = inject(FormBuilder);
  private filmeService = inject(FilmeService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  editando = signal(false);
  private filmeId = signal<number | null>(null);

  form = this.fb.group({
    title:    ['', Validators.required],
    year:     [null as number | null, [Validators.required, Validators.min(1888)]],
    runtime:  [null as number | null, [Validators.required, Validators.min(1)]],
    genres:   ['', Validators.required],
    director: ['', Validators.required],
    actors:   ['', Validators.required],
    plot:     ['', Validators.required],
    rating:   [null as number | null, [Validators.required, Validators.min(0), Validators.max(10)]],
  });

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.filmeId.set(id);
      this.editando.set(true);
      this.filmeService.getById(id).subscribe(filme => {
        this.form.patchValue({
          ...filme,
          genres: filme.genres.join(', '),
          actors: filme.actors.join(', '),
        });
      });
    }
  }

  salvar(): void {
    if (this.form.invalid) return;
    const valor = this.form.getRawValue();
    const filme = {
      title:    valor.title!,
      year:     Number(valor.year),
      runtime:  Number(valor.runtime),
      rating:   Number(valor.rating),
      director: valor.director!,
      plot:     valor.plot!,
      genres:   valor.genres!.split(',').map(g => g.trim()),
      actors:   valor.actors!.split(',').map(a => a.trim()),
    };

    const op = this.editando()
      ? this.filmeService.update(this.filmeId()!, filme)
      : this.filmeService.create(filme);

    op.subscribe(() => this.router.navigate(['/filmes']));
  }

  cancelar(): void {
    this.router.navigate(['/filmes']);
  }
}
