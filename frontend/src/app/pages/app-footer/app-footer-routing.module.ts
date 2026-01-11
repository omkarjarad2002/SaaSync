import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AppFooterPage } from './app-footer.page';

const routes: Routes = [
  {
    path: '',
    component: AppFooterPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AppFooterPageRoutingModule {}
