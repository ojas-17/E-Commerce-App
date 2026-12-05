import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { User } from '../../../models/user.model';
import { Store } from '@ngrx/store';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-profile-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.css'
})
export class ProfilePageComponent {
  page = 1;
  editFirstName = false;
  editLastName = false;
  editUserName = false;
  editEmail = false;
  firstName = "";
  lastName = "";
  userName = "";
  email = "";

  user$: Observable<User>;

  constructor(private api: ApiService, private store:Store<{User: User}>) {
    this.user$ = store.select("User");
  }

  ngOnInit() {
    this.user$.subscribe(data => {
      this.firstName = data.firstName
      this.lastName = data.lastName
      this.userName = data.userName
      this.email = data.email
    })
  }

  handleUpdateUser() {
    // let payload = {
    //   firstName: this.firstName,
    //   lastName: this.lastName,
    //   userName: this.userName,
    //   email: this.email
    // }
    // this.api.UpdateProduct()
  }

}
