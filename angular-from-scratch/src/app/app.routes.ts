import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { CounterPageComponent } from './pages/counter-page/counter-page.component';
import { StructuralDirectivesComponent } from './pages/structural-directives/structural-directives.component';
import { AttributeDirectivesPageComponent } from './pages/atribute-directive-page/atribute-directive-page.component';
import { DataBindingPageComponent } from './pages/data-binding/data-binding.component';
//import { ServicePageComponent } from './pages/service-pages/service-pages.component';

export const routes: Routes = [
  { path: 'home', component: HomePageComponent},
  {path: 'counter', component: CounterPageComponent},
  {path: 'atribute', component:AttributeDirectivesPageComponent },
  {path:'data',component:DataBindingPageComponent},
  {path:'structural', component: StructuralDirectivesComponent},
  //{path:'service',component:ServicePageComponent},
  {path: '**', redirectTo: 'home', pathMatch:'full'}
  
];