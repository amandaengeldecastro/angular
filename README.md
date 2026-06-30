# [Pós-graduação em Arquitetura de Software em Java] Angular

> Documentação de referência oficial: [https://angular.dev/overview](https://angular.dev/overview)

## Angular
É um framework da Google que cria um SPA - Single Page Application.

Para rodar a aplicação:
```
ng serve
```

> **Angular 17+**: usa `@if` / `@for` no lugar de `*ngIf` / `*ngFor`, e `signal()` para reatividade.  
> Componentes são **standalone** — cada um declara seus próprios `imports` no `@Component`, sem `AppModule`.  
> O `app.config.ts` substitui o `AppModule` para providers globais (rotas, HttpClient, etc).

---

## Backend

Dentro da pasta `backend`, iniciar o json-server:

```
npm init -y
npm i json-server
```

O **json-server** é uma biblioteca Node.js que permite criar uma API REST, populada com os dados do arquivo `db.json`.

Para iniciar o backend:
```
npm start
```
> Roda na porta `http://localhost:3001`. Endpoints disponíveis: `/movies` e `/series`.

---

## Frontend

[Instalação](https://angular.dev/tools/cli/setup-local) do Angular CLI:
```
npm i -g @angular/cli
```

Criar a aplicação:
```
ng new frontend --minimal
```
> `--minimal` cria componentes com template inline (sem arquivos separados de HTML/CSS).  
> No projeto, todos os componentes foram evoluídos para `templateUrl` e `styleUrl`.

### Angular Material
```
ng add @angular/material
```

### Componentes gerados
```
# Sempre passar o path completo a partir de app/
ng generate component components/template/header
ng generate component components/template/footer
ng generate component components/template/navigation
ng generate component views/home
ng generate component views/filmes/filmes-lista
ng generate component views/filmes/filmes-form
ng generate component views/filmes/filmes-lancamentos
ng generate component views/series/series-lista
ng generate component views/series/series-form
ng generate component views/series/series-lancamentos
```

### Serviços gerados
```
ng generate service services/filme
ng generate service services/serie
```

---

## Boas práticas adotadas

> Baseado no guia de boas práticas para TypeScript e Angular aplicado neste projeto.

### TypeScript

- **Strict type checking** — sem uso de `any`; tipos explícitos em interfaces (`Filme`, `Serie`) e inferência onde o tipo é óbvio
- Preferir **inferência de tipo** quando o tipo é óbvio
- Usar `unknown` quando o tipo é incerto, nunca `any`
- **`FormGroup` tipado** — formulários declaram o tipo de cada campo (`null as number | null`), eliminando `unknown` no `.getRawValue()`
- **Sem cast desnecessário** — `(g: string)` removido nos `.map()` quando o TypeScript já infere o tipo pelo `FormGroup`

### Angular

- **Standalone components** — nenhum `NgModule`; cada componente declara seus próprios `imports`
- **Não definir `standalone: true`** no decorator — é o padrão a partir do Angular v20+
- **Não definir `changeDetection: ChangeDetectionStrategy.OnPush`** explicitamente — é o padrão a partir do Angular v22+
- **Signals para estado local** — `signal()` e `.set()` / `.update()` em todos os componentes; nunca `.mutate()`
- **Lazy loading** para rotas de features
- **Não usar `@HostBinding` / `@HostListener`** — usar o objeto `host` dentro de `@Component` ou `@Directive`
- **`NgOptimizedImage`** para todas as imagens estáticas (não funciona com base64 inline)

### Acessibilidade

- Passar em todas as verificações **AXE**
- Seguir os mínimos **WCAG AA** — gerenciamento de foco, contraste de cores e atributos ARIA

### Components

- Componentes pequenos com **responsabilidade única**
- Usar as funções **`input()`** e **`output()`** em vez dos decorators `@Input` e `@Output`
- Usar **`computed()`** para estado derivado
- Preferir **templates inline** para componentes pequenos
- Preferir **Signal Forms** (`@angular/forms/signals`) para novos formulários — estáveis no Angular v22+
- Quando não usar Signal Forms, preferir **Reactive Forms** em vez de Template-driven
- **Não usar `ngClass`** — usar bindings de `class` diretamente
- **Não usar `ngStyle`** — usar bindings de `style` diretamente
- Usar caminhos **relativos ao arquivo `.ts`** para `templateUrl` e `styleUrl`

### State Management

- Usar **signals** para estado local do componente
- Usar **`computed()`** para estado derivado
- Manter transformações de estado **puras e previsíveis**
- **Não usar `.mutate()`** em signals — usar `.update()` ou `.set()`

### Templates

- Manter templates **simples**, sem lógica complexa
- Usar **controle de fluxo nativo** (`@if`, `@for`, `@switch`) em vez de `*ngIf`, `*ngFor`, `*ngSwitch`
- Usar o **async pipe** para lidar com observables
- **Não assumir globals** como `new Date()` disponíveis — calcular no componente e passar como parâmetro

### Services

- Projetar services com **responsabilidade única**
- Usar **`providedIn: 'root'`** para services singleton
- Preferir o decorator **`@Service`** em vez de `@Injectable({providedIn: 'root'})` para novos services singleton (Angular v22+)
- Usar a função **`inject()`** em vez de injeção por `constructor`

---

## Angular Material — Módulos utilizados

| Módulo | Usado em |
|---|---|
| `MatToolbarModule` | Header, Footer |
| `MatButtonModule` | Listas, formulários |
| `MatIconModule` | Navigation, listas, formulários |
| `MatSidenavModule` | Navigation |
| `MatListModule` | Navigation |
| `MatDividerModule` | Navigation |
| `MatCardModule` | Home, listas, lançamentos |
| `MatFormFieldModule` | Formulários de filme e série |
| `MatInputModule` | Formulários de filme e série |
| `MatProgressSpinnerModule` | Listas e lançamentos |

---

## Estrutura do projeto

```
frontend/src/app/
├── app.ts                       # Componente raiz
├── app.html                     # Template raiz
├── app.css                      # Estilos raiz (flex layout)
├── app.config.ts                # Providers globais (Router, HttpClient)
├── app.routes.ts                # Rotas da aplicação
├── services/
│   ├── filme.service.ts         # GET, POST, PUT, DELETE → /movies
│   └── serie.service.ts         # GET, POST, PUT, DELETE → /series
├── components/template/
│   ├── header/                  # MatToolbar com logo
│   ├── footer/                  # MatToolbar rodapé
│   └── navigation/              # MatSidenav com links para Filmes e Séries
└── views/
    ├── home/                    # Página inicial com mat-card
    ├── filmes/
    │   ├── filmes-lista/        # Lista todos os filmes com editar/deletar
    │   ├── filmes-form/         # Formulário criar/editar filme
    │   └── filmes-lancamentos/  # Filmes lançados no último ano
    └── series/
        ├── series-lista/        # Lista todas as séries com editar/deletar
        ├── series-form/         # Formulário criar/editar série
        └── series-lancamentos/  # Séries lançadas no último ano
```
