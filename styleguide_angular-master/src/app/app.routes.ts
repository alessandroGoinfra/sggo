import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/shell/shell').then((m) => m.ShellComponent),
    children: [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
      {
        path: ':pageId',
        loadComponent: () =>
          import('./pages/doc-viewer/doc-viewer').then((m) => m.DocViewerComponent),
      },
    ],
  },
  { path: '**', redirectTo: '/login' },
];
