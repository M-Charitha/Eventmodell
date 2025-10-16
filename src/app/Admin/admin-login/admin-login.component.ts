import { Component } from '@angular/core';

import { AuthService } from '../../Services/auth.service';

import { Router } from '@angular/router';


@Component({

  selector: 'app-admin-login',

  templateUrl: './admin-login.component.html',

  styleUrls: ['./admin-login.component.css']

})

export class AdminLoginComponent {

  credentials = { email: '', password: '' };

  errorMsg = '';

  bgImage: string = 'assets/images/login-bg.jpg'; // same background as user login

  constructor(private auth: AuthService, private router: Router) {}

  login() {

    this.auth.adminLogin(this.credentials).subscribe({

      next: (res: any) => {

        console.log('Admin login success');

        this.auth.setToken(res.token);

        this.router.navigate(['/admin-dashboard']);

      },

      error: () => {

        this.errorMsg = 'Invalid credentials';

      }

    });

  }

  // Toggle navigation

  goTo(type: string) {

    if (type === 'user') {

      this.router.navigate(['/login']);

    }

  }

}
 