
import { Component } from '@angular/core';
import { AuthService } from 'src/app/Services/auth.service';
import { Router } from '@angular/router';

@Component({

  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']

})

export class LoginComponent {

  email: string = '';
  password: string = '';
  bgImage: string = 'assets/images/login-bg.jpg'; // background image

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {

    this.authService.login({ email: this.email, password: this.password }).subscribe({

      next: (res: any) => {
        console.log("im in");

        this.authService.setToken(res.token);

        this.router.navigate(['/dashboard']);

      },

      error: () => {

        alert('Login failed! Please check your credentials.');

      }

    });

  }

}
 