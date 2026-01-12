import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo:'app-home',
    pathMatch:'full'
  },
  {
    path: 'app-home',
    loadChildren: () => import('./pages/home-page/home-page.module').then( m => m.HomePageModule)
  },
  {
    path: 'app-footer',
    loadChildren: () => import('./pages/app-footer/app-footer.module').then( m => m.AppFooterPageModule)
  },
  {
    path: 'app-signup-page',
    loadChildren: () => import('./pages/signup-page/signup-page.module').then( m => m.SignupPageModule)
  },
  {
    path: 'app-signin-page',
    loadChildren: () => import('./pages/signin-page/signin-page.module').then( m => m.SigninPageModule)
  }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
