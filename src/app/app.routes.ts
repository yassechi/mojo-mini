import { Routes } from '@angular/router';
import { Test } from './features/test/test';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Organisations } from './features/organisations/organisations';
import { Employes } from './features/employes/employes';
import { Contrats } from './features/contrats/contrats';
import { Demandes } from './features/demandes/demandes';
import { Parametres } from './features/parametres/parametres';
import { EditEmploye } from './features/employes/edit-employe/edit-employe';
import { InfoEmploye } from './features/employes/info-employe/info-employe';
import { Notfound } from './pages/notfound/notfound';

export const routes: Routes = [
  { path: 'test', component: Test },
  { path:'home', component:Home},
  { path:'about', component:About},
  { path:'organisations', component:Organisations},
  { path:'employes', component:Employes},
  { path:'contrats', component:Contrats},
  { path:'demandes', component:Demandes},
  { path:'parametres', component:Parametres},
  { path:'edit-employe/:id', component:EditEmploye},
  { path:'info-employe/:id', component:InfoEmploye},
  { path:'/', component:Notfound},
];
