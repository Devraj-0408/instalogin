import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SignupComponent } from './signup/signup.component';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
    {component:HomeComponent,path:"home"},
    {component:LoginComponent,path:""},
    {component:DashboardComponent,path:"dashboard"},
    {component:SignupComponent,path:"signup"}
];
