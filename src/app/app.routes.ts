import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./privado/componentesPrivados/layout-component/layout-component')
        .then(m => m.LayoutComponent),

    children: [
      {
        path: 'inteligencia',
        loadComponent: () =>
          import('./privado/features/inteligencia-component/inteligencia-component')
            .then(m => m.InteligenciaComponent)
      }

    ]
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./publico/componentes/login-component/login-component')
        .then(m => m.LoginComponent)
  },
{
  path: 'sign',
  loadComponent: () =>
    import('./publico/componentes/signUp-component/signUp-component')
      .then(m => m.SignUpComponent)
  },
  {
    path:'updated',
    loadComponent: () =>
      import('./privado/componentesPrivados/updated-component/updated-component')
        .then(m => m.UpdatedComponent)
  },

{
  path: '**',
    redirectTo: ''
}
];