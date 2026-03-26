import { Component, OnInit } from '@angular/core';
import { ReferralService } from '../services/referral';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  standalone: false
})
export class HomePage implements OnInit {

  referralCode!: string | null;

  constructor(private referralService: ReferralService) {}

  ngOnInit() {
    this.referralCode = this.referralService.generateReferralCode();
  }

  shareViaWhatsApp() {
    const link = this.referralService.generateReferralLink( this.referralCode!);
    const message = `Join this app using my referral code ${this.referralCode}. ${link}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_system');
  }
}
