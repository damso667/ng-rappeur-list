import { Component, OnInit } from '@angular/core';
import { RappeurForms } from '../rappeur-forms/rappeur-forms';
import { rappeurs } from '../rappeurs';
import { NgIf } from "@angular/common";

@Component({
  selector: 'app-add-rappeur',
  imports: [RappeurForms, NgIf],
  template: `
    <h1 style="text-align: center; margin-top:20px">Ajouter un Rappeur</h1>
     <app-rappeur-forms *ngIf="rappeur" [rappeur]="rappeur"></app-rappeur-forms>
  `,
  styles: ``,
})
export class AddRappeur implements OnInit {
   rappeur!:rappeurs
  constructor() {}

  ngOnInit(){
   this.rappeur = new rappeurs();
  }


}
