import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouteReuseStrategy, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { User } from '../../../models/user.model';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { addUser } from '../../store/actions/user.action';
import { addToken } from '../../store/actions/token.action';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-login-page',
  imports: [RouterLink, FormsModule, NgClass],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {
  user$: Observable<User>;
  token$: Observable<string>;

  username: string = "";
  password: string = "";
  showPassword = false;

  constructor(private api:ApiService, private store:Store<{User:User, Token:string}>, private router:Router) {
    this.user$ = store.select("User")
    this.token$ = store.select("Token")
  }

  toggleShowPassword() {
    this.showPassword = !this.showPassword
  }

  login() {
    let payload = {
      username: this.username,
      password: this.password
    }
    console.log('check')
    this.api.login(payload).subscribe(data => {
      // console.log(data);
      this.store.dispatch(addUser({payload: data.user}))
      this.store.dispatch(addToken({payload: data.token}))
      this.router.navigate(['/'])
    })
  }

  onKeyDown(event: KeyboardEvent) {
    if(event.key === 'Enter') {
      this.login()
    }
  }

}
