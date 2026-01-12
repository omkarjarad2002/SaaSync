import { Component } from '@angular/core'; 
import { ModalController } from '@ionic/angular';
import { SigninPageModule } from '../signin-page/signin-page.module';
import { SignupPage } from '../signup-page/signup-page.page';

@Component({
  selector: 'app-home',
  templateUrl: './home-page.page.html',
  styleUrls: ['./home-page.page.scss'],
  standalone: false, 
})
export class HomePage {
  constructor (private modalCtrl : ModalController){};

  async openSignup(){
    const modal = await this.modalCtrl.create({
      component:SignupPage
    })

    return await modal.present();
  }
}