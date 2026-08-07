import { Routes } from '@angular/router';

export const routes: Routes = [

  {

    
    path: '',
    loadComponent: () =>
      import('./privado/componentesPrivados/layout-component/layout-component')
        .then(m => m.LayoutComponent),

    children: [

      // {
      //   path: 'menu',
      //   loadComponent: () =>
      //     import('./publico/desplegable-component/desplegable-component')
      //       .then(m => m.DesplegableComponent),
      // },

      {
        path: 'formulario',
        loadComponent: () =>
          import('./publico/componentes/formulario-component/formulario-component')
            .then(m => m.FormularioComponent),
      },

      {
        path: '',
        redirectTo: 'menu',
        pathMatch: 'full'
      }

    ]
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./publico/componentes/login-component/login-component')
        .then(m => m.LoginComponent),
  },
  {
    path: 'sign',
    loadComponent: () =>
      import('./publico/componentes/signUp-component/signUp-component')
        .then(m => m.SignUpComponent),
  },
  {
    path: 'updated',
    loadComponent: () =>
      import('./privado/componentesPrivados/updated-component/updated-component')
        .then(m => m.UpdatedComponent),
  },

  {
    path: '**',
    redirectTo: ''
  }

];