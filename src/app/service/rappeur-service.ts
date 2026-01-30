import { Injectable } from '@angular/core';
import { rappeurs } from '../rappeurs';
import { RAPPEURE } from '../mock-rappeur';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RappeurService {
  constructor(private http: HttpClient) {}
  
getRappeurLists(): Observable<rappeurs[]> {
  return this.http.get<rappeurs[]>('api/rappeur').pipe(
    tap((response) => {
      console.table(response);
    }), 
    catchError((error) => {
      console.error('Erreur lors de la récupération des rappeurs:', error);
      
      return of([]); 
    })
  );
}

updateRappeur(rappeur: rappeurs): Observable<any> {
  const httpOptions = {
    headers: { 'Content-Type': 'application/json' },
  };
  return this.http.put(`api/rappeur/${rappeur.id}`, rappeur, httpOptions).pipe(
    tap(() => {
      console.log('Rappeur mis à jour avec succès');
    }),
    catchError((error) => {
      console.error('Erreur lors de la mise à jour du rappeur:', error);
      return of(null);
    })
  );
}

getRappeurById(id: number): Observable<rappeurs | undefined> {//la methode est de type observable qui retourne un rappeur ou undefined
  return this.http.get<rappeurs | undefined>(`api/rappeur/${id}`).pipe(//on utilise backtick pour inclure la variable id dans l'url
    tap((response) => {
      console.log('Rappeur récupéré:', response);
    }),
    catchError((error) => {
      console.error(`Erreur lors de la récupération du rappeur avec l'ID ${id}:`, error);
      return of(undefined); // Retourne undefined en cas d'erreur
    })
  );
}

//methode de suppression de rappeur
deleteRappeur(id: number): Observable<any> {
  return this.http.delete(`api/rappeur/${id}`).pipe(
    tap((res) => { console.log(res)}),
  )
  }

//methode d'ajout de rappeur
postRappeur(rappeur:rappeurs):Observable<rappeurs>{
    const httpOptions = {
    headers: { 'Content-Type': 'application/json' },
  }
  return this.http.post<rappeurs>(`api/rappeur`, rappeur,httpOptions).pipe(
    tap((res)=>console.log(res)))  }

//methode de recherche de rappeur par nom
searchRappeurList(term: string): Observable<rappeurs[]> {
  if (term.length<=1){
    return of([]);
  }
  return this.http.get<rappeurs[]>(`api/rappeur/?name=${term}`).pipe(
    tap((response) => {
      console.log('Rappeurs trouvés:', response); 
    }),
    catchError((error) => {
      console.error('Erreur lors de la recherche des rappeurs:', error);
      return of([]);
    })
  );
}

 getRappeurByType(): string[] {
  return [
    'poet',
    'brutale',
    'lyrist',
    'party',
    'melodic',
    'buit',
    'trap',
    'intelligent',
    'love'
  ];
}

}
