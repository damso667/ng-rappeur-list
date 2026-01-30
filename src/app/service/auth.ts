import { Injectable } from '@angular/core';
import { delay, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  isLoggin!: boolean;
  redirectUrl!: string;

  login(nom:string,password:string): Observable<boolean> {
    const isAuthenticated = (nom === 'admin' && password === '667');
    return of(isAuthenticated).pipe(
      delay(1000), // Simule un délai de connexion
      tap((isLoggin) => {
        this.isLoggin = isLoggin;
      })
    );
    
  }
  logout(): void {  
    this.isLoggin = false;
  }

  
}
