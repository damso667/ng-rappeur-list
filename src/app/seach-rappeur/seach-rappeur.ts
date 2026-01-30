import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, Subject, Subscribable, switchMap } from 'rxjs';
import { AsyncPipe, NgForOf, NgIf } from "@angular/common";
import { AsyncAction } from 'rxjs/internal/scheduler/AsyncAction';
import { rappeurs } from '../rappeurs';
import { RappeurService } from '../service/rappeur-service';

@Component({
  selector: 'app-seach-rappeur',
  imports: [FormsModule, NgForOf,AsyncPipe,NgIf],
  templateUrl: './seach-rappeur.html',
  styles: `.search-card {
  width: 100%;
  max-width: 420px;
  border-radius: 6px;
}

.search-input {
  width: 100%;
  border: none;
  outline: none;
  font-size: 15px;
  color: #333;
}

.search-input::placeholder {
  color: #b5b5b5;
}

.search-underline {
  height: 2px;
  background-color: #e0e0e0;
  margin-top: 6px;
  transition: background-color 0.3s ease;
}

/* Effet focus (pro et subtil) */
.search-input:focus + .search-underline {
  background-color: #0d6efd; /* couleur bootstrap primary */
}

.list-group-item {
  border: none;
  padding: 10px 16px;
}

.list-group-item:hover {
  background-color: #f8f9fa;
}


`,
})
export class SeachRappeur implements OnInit {
  searchterm = new Subject<string>();
  rappeur$!: Subscribable<any>;

   constructor( private router:Router, private service: RappeurService) {}

  ngOnInit(): void {
     this.rappeur$ = this.searchterm.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((term)=>this.service.searchRappeurList(term))
     );
  }

  search(term: string): void {
    this.searchterm.next(term);
  }

  goTORap(rapeur: rappeurs): void {
   this.router.navigate(['/rappeurs', rapeur.id]);
  }

 



}
