import { Routes } from '@angular/router';
import { ListRappeur } from './list-rappeur/list-rappeur/list-rappeur';
import { DetailsRappeur } from './details-rappeur/details-rappeur/details-rappeur';
import { RappeurNotFull } from './rappeur-not-full/rappeur-not-full';
import { EditRappeur } from './edit-rappeur/edit-rappeur';
import { AddRappeur } from './add-rappeur/add-rappeur';
import { authGuard } from './guard/auth-guard';
import { Login } from './login/login';

export const routes: Routes = [
    {
        path: 'rappeurs', component: ListRappeur, canActivate : [authGuard]
    },
    {
        path: 'rappeurs/:id', component: DetailsRappeur , canActivate : [authGuard]
    
    },

    {
        path: 'addRappeur', component:AddRappeur, canActivate : [authGuard]
    },
    {
    path: '', redirectTo: 'rappeurs', pathMatch: 'full'
     },
    {
        path: 'edit-rappeur/:id', component: EditRappeur, canActivate : [authGuard]
    },
    {
        path: 'login', component: Login
    },
     {
         path: '**', component: RappeurNotFull
     }
];
