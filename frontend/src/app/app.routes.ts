import { Routes } from '@angular/router';
import { Home } from './views/home/home';
import { FilmesLista } from './views/filmes/filmes-lista/filmes-lista';
import { FilmesForm } from './views/filmes/filmes-form/filmes-form';
import { FilmesLancamentos } from './views/filmes/filmes-lancamentos/filmes-lancamentos';
import { SeriesLista } from './views/series/series-lista/series-lista';
import { SeriesForm } from './views/series/series-form/series-form';
import { SeriesLancamentos } from './views/series/series-lancamentos/series-lancamentos';

export const routes: Routes = [
  { path: '', component: Home },

  { path: 'filmes', component: FilmesLista },
  { path: 'filmes/novo', component: FilmesForm },
  { path: 'filmes/lancamentos', component: FilmesLancamentos },
  { path: 'filmes/:id/editar', component: FilmesForm },

  { path: 'series', component: SeriesLista },
  { path: 'series/nova', component: SeriesForm },
  { path: 'series/lancamentos', component: SeriesLancamentos },
  { path: 'series/:id/editar', component: SeriesForm },
];
