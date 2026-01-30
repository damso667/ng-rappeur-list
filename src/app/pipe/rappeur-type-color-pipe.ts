import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'rappeurTypeColor'
})
export class RappeurTypeColorPipe implements PipeTransform {

  transform(type: string): string  {
    let colorClass!: string;

    switch (type) {
      case 'lyricist': colorClass = 'bg-secondary'; break; // Gris/Violet
      case 'poet': colorClass = 'bg-primary'; break;      // Bleu
      case 'party': colorClass = 'bg-warning text-dark'; break; // Jaune/Orange
      case 'melodic': colorClass = 'bg-success'; break;    // Vert
      case 'trap': colorClass = 'bg-danger'; break;       // Rouge
      case 'bruit': colorClass = 'bg-dark'; break;        // Marron/Noir
      case 'brutale': colorClass = 'bg-black'; break;     // Noir
      case 'love': colorClass = 'bg-info text-dark'; break; // Rose/Cyan
      default: colorClass = 'bg-light text-dark'; break;  // Par défaut
    }

    // ON RETOURNE TOUT D'UN COUP ICI
    return `badge rounded-pill ${colorClass} me-1`; 
  }

}
