import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { rappeurs } from '../../rappeurs';
import { RAPPEURE } from '../../mock-rappeur';
import { DatePipe, NgForOf,NgIf } from '@angular/common';
import { RappeurTypeColorPipe } from '../../pipe/rappeur-type-color-pipe';
import { RappeurService } from '../../service/rappeur-service';
import { Loader } from "../../loader/loader";

@Component({
  selector: 'app-details-rappeur',
  imports: [NgIf, DatePipe, RappeurTypeColorPipe, NgForOf, Loader],
  templateUrl: './details-rappeur.html',
  styleUrl: './details-rappeur.css',
})
export class DetailsRappeur implements OnInit {
  rapeurList!: rappeurs[];
  rapeur! : rappeurs;

  constructor(private route: ActivatedRoute, private router: Router, private rappeurService: RappeurService){}


  ngOnInit(): void {
    this.rappeurService.getRappeurLists().subscribe( data => {
      this.rapeurList = data;
    });
    const rappeurId = this.route.snapshot.paramMap.get('id');

    if(rappeurId){
      this.rappeurService.getRappeurById(+rappeurId).subscribe(
        (rappeur) => {
          this.rapeur = rappeur!;
        },
        (error) => {
          console.error('Erreur lors de la récupération du rappeur :', error);
        }
      );
    }
    
  }
  goToRap(): void {
    this.router.navigate(['rappeurs']);
  }
  EditRappeur(rapeur: rappeurs): void {
    this.router.navigate(['edit-rappeur', this.rapeur.id]);
  }

  deleteRappeur(rappeur: rappeurs){
    this.rappeurService.deleteRappeur(+rappeur.id).subscribe(
      () => this.goToRap()
    )
  }

}
