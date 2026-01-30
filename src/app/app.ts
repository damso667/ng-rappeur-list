import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RAPPEURE } from './mock-rappeur';
import { rappeurs } from './rappeurs';
import { DatePipe, NgForOf, NgIf } from '@angular/common';
import { BorderCard } from "./border-card";
import { RappeurTypeColorPipe } from "./pipe/rappeur-type-color-pipe";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgIf],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  styles: `.navbar-marine {
  background-color: #0b1c2d; /* bleu marine */
}

.navbar-marine .navbar-brand,
.navbar-marine .nav-link {
  color: #ffffff;
  font-weight: 500;
}

.navbar-marine .nav-link:hover {
  color: #f1c40f; /* doré discret */
}

.navbar-marine .nav-link.active {
  color: #f1c40f;
  font-weight: 600;
}

/* Bouton mobile */
.navbar-marine .navbar-toggler {
  border-color: rgba(255, 255, 255, 0.3);
}

.navbar-marine .navbar-toggler-icon {
  filter: invert(1);
}
`,
})
export class App  {
  //  RappeurList: rappeurs[] = RAPPEURE;
  //  rapeurSelected !: rappeurs | undefined;
  //  message!: string

  //  ngOnInit(): void {
  //    console.table(this.RappeurList);
  //  }

  //  selectRappeur(rappeurId: string): void {
  //   const rappeur: rappeurs|undefined = this.RappeurList.find(rappeur => rappeur.id === +rappeurId)
  //   // const input: number = +(event.target as HTMLInputElement).value;//permet de recuperer la valeur de l'input
    
  //   if (rappeur){
  //     console.log(`You have selected ${rappeur.name}`);
  //     this.rapeurSelected = rappeur;
  //     this.message = "vous avez chois le rappeur:"
  //   }else{
  //     console.log("Rappeur not found");
  //     this.rapeurSelected = undefined;
  //     this.message = "aucun rappeur ne correspond cet identifient"
  //   }
     
  //  }
}
