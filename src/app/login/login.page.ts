import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ReferralService } from '../services/referral';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  standalone: false
})
export class LoginPage {

  mobileNumber = '';

  constructor(
    private referralService: ReferralService,
    private router: Router
  ) {}

  login() {
    if (this.mobileNumber.length !== 10) {
      alert('Enter valid mobile number');
      return;
    }

    // ✅ Assume login success (POC)
    this.referralService.createReferralIfNotExists();
    this.router.navigateByUrl('/home');
  }
}
