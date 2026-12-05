import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-signup-page',
  imports: [RouterLink, FormsModule, NgClass],
  templateUrl: './signup-page.component.html',
  styleUrl: './signup-page.component.css'
})
export class SignupPageComponent {
  userName = "";
  firstName = "";
  lastName = "";
  email = "";

  
  password = "";
  showPassword1 = false;
  confirmPassword = "";
  showPassword2 = false;

  constructor(private api: ApiService, private router: Router) { }

  toggleShowPassword1() {
    this.showPassword1 = !this.showPassword1
  }

  toggleShowPassword2() {
    this.showPassword2 = !this.showPassword2
  }

  signup() {
    if(this.password === this.confirmPassword) {
      let payload = {
        firstName: this.firstName,
        lastName: this.lastName,
        userName: this.userName,
        email: this.email,
        password: this.password
      }

      this.api.register(payload).subscribe(() => {
        this.router.navigate(['/login'])
      })
    }
  }
}
