import { Component, Input, input, OnInit } from '@angular/core';
import { RappeurService } from '../service/rappeur-service';
import { Router } from '@angular/router';
import { NgForOf, NgIf } from '@angular/common';
import { rappeurs } from '../rappeurs';
import { FormsModule, NgModel } from '@angular/forms';
import { RappeurTypeColorPipe } from '../pipe/rappeur-type-color-pipe';

@Component({
  selector: 'app-rappeur-forms',
  imports: [NgIf,FormsModule,RappeurTypeColorPipe,NgForOf],
  templateUrl: './rappeur-forms.html',
  styleUrls: ['./rappeur-forms.css']
})
export class RappeurForms implements OnInit {
   type!: string[]
   @Input() rappeur!: rappeurs
   addSubmit!: boolean

  constructor(private rappeurService: RappeurService, private router: Router) {}

  ngOnInit(): void {
     this.type = this.rappeurService.getRappeurByType();
     this.addSubmit = this.router.url.includes('addRappeur'); //include permet de verifier si l'url contient 'addRappeur'

  }

  hasType(type: string):boolean {//permet de verifier si le rappeur a un type
    return this.rappeur.types.includes(type);
  }

  selectType($event: Event, type: string): void {//permet de selectionner un type
    const isChecked: boolean = ($event.target as HTMLInputElement).checked;
    if (isChecked) {
      this.rappeur.types.push(type);//permet d'ajouter un type dans le tableau
    } else {
      const index = this.rappeur.types.indexOf(type);//permet de trouver l'index du type a supprimer
      this.rappeur.types.splice(index, 1);//permet de supprimer le type du tableau
    }
  }

  onSubmitForm(): void {
    if(this.addSubmit){//permet de savoir si on est dans le mode ajout ou edition d'un  rappeur
      this.rappeurService.postRappeur(this.rappeur).subscribe((res) => {this.router.navigate(['/rappeurs', res.id]);
      })
    }else{}
      this.rappeurService.updateRappeur(this.rappeur).subscribe(() => {this.router.navigate(['/rappeurs', this.rappeur.id]); 
    });
    
  } 

  isTypeValid(type: string): boolean {//permet de valider les types selectionnes
    if (this.rappeur.types.length === 1 && this.hasType(type)) {//verifie si le rappeur a un seul type et si c'est celui selectionne
      return false;
    }
    if (this.rappeur.types.length >= 3 && !this.hasType(type)) {
      return false;
  }
    return true; 
}

isdisable(type: string): boolean{
  const types  =  this.rappeur.types.length
  if(types==1 && this.hasType(type)){
    return false
  }if(types>2 && !this.hasType(type)){
    return false
  }
return true

}

}
