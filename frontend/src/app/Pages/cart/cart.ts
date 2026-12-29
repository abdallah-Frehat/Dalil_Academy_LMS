import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Checkout } from '../../Core/Services/checkout';
import { trackOf } from '../../Core/tracks';
import { Cart } from '../../services/cart';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class CartPage {
  cart = inject(Cart);
  favorites = inject(FavoritesService);
  checkout = inject(Checkout);
  readonly trackOf = trackOf;
  readonly cancelled = inject(ActivatedRoute).snapshot.queryParamMap.has('cancelled');

  constructor() {
    this.checkout.error.set(null);
  }
}
