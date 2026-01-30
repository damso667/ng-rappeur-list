import { Component, NgModule, OnInit } from '@angular/core';
import { Auth } from '../service/auth';
import { Router } from '@angular/router';
import { NgClass, NgIf } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';
import { rappeurs } from '../rappeurs';

@Component({
  selector: 'app-login',
  imports: [NgClass,NgIf,FormsModule],
  templateUrl: './login.html',
  styles: ``,
})
export class Login implements OnInit {
  message!: string
  password!:string
  name!:string
  authService!: Auth;
  rappeur!:rappeurs

  constructor(private auth: Auth, private router: Router) {}

  ngOnInit(): void {
      this.authService = this.auth;
  }

  setMessage() {
    if(this.auth.isLoggin) {
      this.message = 'Vous êtes connecté.';
    } else {
      this.message = 'Identifiant ou mot de passe incorrect.';
    }
  }

  login() {
    this.message = `Tentitative de connexion en tant que ${this.name}...`;
    this.auth.login(this.name, this.password).subscribe((isLoggedIn:boolean) => {
      this.setMessage();
      if (isLoggedIn){
         this.router.navigate([`/rappeurs`]);
      }else{
        this.password = '';
        this.router.navigate(['/login']);
      }
      
    })

  }

  logout() {
    this.auth.logout();
    this.message = 'Vous êtes déconnecté.';    
    }



}
