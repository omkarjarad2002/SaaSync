import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { SignupPage } from '../signup-page/signup-page.page';

@Component({
  selector: 'app-signin-page',
  templateUrl: './signin-page.page.html',
  styleUrls: ['./signin-page.page.scss'],
  standalone:false
})
export class SigninPage implements OnInit {
  constructor(private router:Router, private modalCtrl:ModalController) {}

  ngOnInit() {
  }

  dismiss(){
    this.modalCtrl.dismiss();
  }

  
  async goToSignup(){
    await this.dismiss();
    const modal = await this.modalCtrl.create({
      component:SignupPage
    })

    return await modal.present();
  }

  onSubmit(){
    this.router.navigate(["/app-home"])
  }

}
