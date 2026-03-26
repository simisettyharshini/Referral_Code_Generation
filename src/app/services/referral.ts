import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ReferralService {

  // 🔐 Storage keys
  private readonly CODE_KEY = 'referral_code';
  private readonly LINK_KEY = 'referral_link';

  // 🌐 Backend base URL (staging)
  private readonly BASE_REFERRAL_URL =
    'https://bandhan-app-backend-staging-37fc5f47c4fb.herokuapp.com';

  constructor() {}

  // 🔑 Generate unique referral code
  generateReferralCode(): string {
    return 'REF-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  // 🔗 Append referral code directly to URL
  generateReferralLink(code: string): string {
    return `${this.BASE_REFERRAL_URL}/${code}`;
  }

  // 🧠 Create referral only once (prevent regeneration)
  createReferralIfNotExists(): void {
    let code = localStorage.getItem(this.CODE_KEY);
    let link = localStorage.getItem(this.LINK_KEY);

    if (!code || !link) {
      code = this.generateReferralCode();
      link = this.generateReferralLink(code);

      localStorage.setItem(this.CODE_KEY, code);
      localStorage.setItem(this.LINK_KEY, link);
    }
  }

  // 📥 Get stored referral code
  getReferralCode(): string | null {
    return localStorage.getItem(this.CODE_KEY);
  }

  // 📤 Get stored referral link
  getReferralLink(): string | null {
    return localStorage.getItem(this.LINK_KEY);
  }

  // ❌ Optional: clear referral (for testing)
  clearReferral(): void {
    localStorage.removeItem(this.CODE_KEY);
    localStorage.removeItem(this.LINK_KEY);
  }
}
