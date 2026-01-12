import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { SigninPageModule } from '../signin-page/signin-page.module';
import { SigninPage } from '../signin-page/signin-page.page';

@Component({
  selector: 'app-signup-page',
  templateUrl: './signup-page.page.html',
  styleUrls: ['./signup-page.page.scss'],
  standalone:false
})
export class SignupPage implements OnInit {

  constructor(private router:Router, private modalCtrl:ModalController) { }

  onSubmit(){
    this.router.navigate(["/app-signin-page"]);
  }

  dismiss(){
    this.modalCtrl.dismiss();
  }

  async goToSignin(){
    await this.dismiss();
    const modal = await this.modalCtrl.create({
      component:SigninPage
    })

    return await modal.present();
  }


  ngOnInit() {
  }

}
