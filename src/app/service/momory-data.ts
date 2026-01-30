import { Injectable } from '@angular/core';

import { InMemoryDbService } from 'angular-in-memory-web-api';
import { RAPPEURE } from '../mock-rappeur';

@Injectable({
  providedIn: 'root',
})
export class MomoryData implements InMemoryDbService {
  createDb() {
    const rappeur = RAPPEURE;
    return { rappeur};
  }
  
}
