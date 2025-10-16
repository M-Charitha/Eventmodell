
import { Component } from '@angular/core';

import { AuthService } from 'src/app/Services/auth.service';

import { Router } from '@angular/router';

@Component({

  selector: 'app-register',

  templateUrl: './register.component.html',

  styleUrls: ['./register.component.css']

})

export class RegisterComponent {

  fullName: string = '';

  email: string = '';

  password: string = '';

  phoneNumber: string = '';

  bgImage: string = 'assets/images/login-bg.jpg'; // background image

  constructor(private authService: AuthService, private router: Router) {}

  onRegister() {

    this.authService.register({

      fullName: this.fullName,

      email: this.email,

      password: this.password,

      phoneNumber: this.phoneNumber

    }).subscribe({

      next: () => {

        alert('Registration successful! Please login.');

        this.router.navigate(['/login']);

      },

      error: () => {

        alert('Registration failed! Try again.');

      }

    });

  }

}
 