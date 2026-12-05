import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { User } from '../../../models/user.model';
import { Token } from '@angular/compiler';
import { Store } from '@ngrx/store';
import { removeUser } from '../../store/actions/user.action';
import { removeToken } from '../../store/actions/token.action';
import { ApiService } from '../../services/api.service';
import { Cart } from '../../../models/cart.model';
import { clearCart } from '../../store/actions/cart.action';

@Component({
  selector: 'app-account-popup',
  imports: [RouterLink],
  templateUrl: './account-popup.component.html',
  styleUrl: './account-popup.component.css'
})
export class AccountPopupComponent {
  user$: Observable<User>
  token$: Observable<Token>
  userId = ""

  constructor(private api:ApiService, private store:Store<{User: User, Token: Token, Cart: Cart}>, private router:Router) {
    this.user$ = store.select("User")
    this.token$ = store.select("Token")
  }

  ngOnInit() {
    this.user$.subscribe(user => {
      this.userId = user.id;
      // console.log(this.userId);
      
    })
  }

  logout() {
    this.store.dispatch(removeUser())
    this.store.dispatch(removeToken())
    this.store.dispatch(clearCart())
    this.api.logout().subscribe()
    this.router.navigate(['/'])
  }
}
