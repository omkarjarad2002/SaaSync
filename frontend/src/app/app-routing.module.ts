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
  }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
