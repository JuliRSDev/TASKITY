// src/app/shared/services/notification.service.ts
import { Injectable } from '@angular/core';
import { ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
    
  constructor(private toastController: ToastController) {}

  async showToast(message: string, type: 'success' | 'warning' = 'success') {
    const toast = await this.toastController.create({
      header: message,
      position: 'top',
      duration: 1500,
      cssClass: type === 'success' ? 'success-toast' : 'warning-toast',
      buttons: [
        {
          text: 'x',
          role: 'cancel',
        },
      ],
    });

    await toast.present();
  }
}
