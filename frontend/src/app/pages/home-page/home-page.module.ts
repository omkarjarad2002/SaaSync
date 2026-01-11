import {NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { HomePageRoutingModule } from './home-page-routing.module';

import { HomePage } from './home-page.page';
import { HeaderPageModule } from '../header/header.module';
import { AppFooterPageModule } from '../app-footer/app-footer.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HomePageRoutingModule,
    HeaderPageModule,
    AppFooterPageModule
  ],
  declarations: [HomePage], 
})
export class HomePageModule {}
