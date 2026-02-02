import {Component, inject, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppHeaderComponent } from '../../shared/header/app-header.component';
import { DeliveryApiService } from '../../services/delivery-api.service';
import {ToastrService} from "ngx-toastr";

@Component({
  selector: 'app-track-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    AppHeaderComponent
  ],
  templateUrl: './track.page.html',
  styleUrls: ['./track.page.css']
})
export class TrackPage {
  trackNumber = '';
  trackResult: any = signal(null);
  toastr = inject(ToastrService);

  constructor(private deliveryApi: DeliveryApiService) {}

  trackShipment(): void {
    const rawValue = this.trackNumber.trim();

    if (!rawValue) {
      this.toastr.error('Заполните номер отправления');
      return;
    }

    this.trackResult.set(null);
    const numericValue = Number(rawValue);
    if (Number.isNaN(numericValue) || numericValue <= 0) {
      this.toastr.error('Введите корректный номер отправления');
      return;
    }

    this.deliveryApi.getDeliveryInfo(numericValue).subscribe((response) => {
      if ('error' in response) {
        this.toastr.error(response.error);
        return;
      }

      this.trackResult.set(response);
    });
  }
}