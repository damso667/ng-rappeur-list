import { Component, OnInit } from '@angular/core';
import { rappeurs } from '../../rappeurs';
import { RAPPEURE } from '../../mock-rappeur';
import { RappeurTypeColorPipe } from "../../pipe/rappeur-type-color-pipe";
import { DatePipe, NgForOf, NgIf } from '@angular/common';
import { BorderCard } from '../../border-card';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { RappeurService } from '../../service/rappeur-service';
import { SeachRappeur } from '../../seach-rappeur/seach-rappeur';
import { Loader } from "../../loader/loader";

@Component({
  selector: 'app-list-rappeur',
  imports: [RappeurTypeColorPipe, NgForOf, DatePipe, BorderCard, SeachRappeur, Loader,NgIf],
  templateUrl: './list-rappeur.html',
  styleUrls: ['./list-rappeur.css'],
})
export class ListRappeur implements OnInit {
  RappeurList!: rappeurs[] | undefined;

  constructor(private router : Router, private rappeurService: RappeurService) {}

  ngOnInit(): void {
    this.rappeurService.getRappeurLists().subscribe(
      (data)=>{
        this.RappeurList = data;
      },
      (error)=>{
        console.error('Erreur lors de la récupération des rappeurs :', error);
      }
    );
  }

  goTORap(rappeurId: number): void {
    // Navigation logic to go to the rappeur details page
    this.router.navigate(['/rappeurs', rappeurId]);

  }
  
  goToAddRappeur() {
    this.router.navigate(['/addRappeur']);
  }

}
