import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AppFooterPageRoutingModule } from './app-footer-routing.module';

import { AppFooterPage } from './app-footer.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AppFooterPageRoutingModule
  ],
  declarations: [AppFooterPage]
})
export class AppFooterPageModule {}
