import { Component, OnInit } from '@angular/core';
import { rappeurs } from '../rappeurs';
import { RappeurService } from '../service/rappeur-service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { RappeurForms } from '../rappeur-forms/rappeur-forms';

@Component({
  selector: 'app-edit-rappeur',
  imports: [NgIf, RappeurForms],
  template: `
    <h1 class="text-center">Edit Rappeur</h1>
        <!-- Image du rappeur -->
    <div class="text-center mb-4">
      <img
        [src]="rappeur?.picture"
        [alt]="'Rappeur ' + rappeur?.name"   
        class="img-fluid"
        style="max-height: 180px"
      />
    </div>
    <app-rappeur-forms *ngIf="rappeur" [rappeur]="rappeur"></app-rappeur-forms>
  `,
  styles: ``,
})
export class EditRappeur implements OnInit {
 rappeur! : rappeurs | undefined;

  constructor(private rappeurService: RappeurService,private router: ActivatedRoute) {}

  ngOnInit(): void {
    const rappeurId: string | null = this.router.snapshot.paramMap.get('id');
    if(rappeurId){
      this.rappeurService.getRappeurById(+rappeurId).subscribe(
        (rappeur) => {
          this.rappeur = rappeur;
        },
        (error) => {
          console.error('Erreur lors de la récupération du rappeur :', error);
        }
      );
    }else{
      // Gérer le cas où l'ID n'est pas présent dans les paramètres de l'URL
      this.rappeur= undefined!;
    }
   
  }
}
