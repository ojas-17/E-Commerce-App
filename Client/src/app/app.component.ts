import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBarComponent } from "./components/nav-bar/nav-bar.component";
import { ApiService } from './services/api.service';
import { User } from '../models/user.model';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { addUser } from './store/actions/user.action';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  user$: Observable<User>;

  constructor(private api:ApiService, private store:Store<{User: User}>) {
    this.user$ = store.select("User")
  }

  ngOnInit() {
    this.api.getUser().subscribe(data => {
      // console.log(data)
      this.store.dispatch(addUser({payload: data.user}))
    })
  }

}
