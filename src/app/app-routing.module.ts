import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IphoneComponent } from './navigratingcomponents/iphone/iphone.component';
import { AndriodComponent } from './navigratingcomponents/andriod/andriod.component';
import { HelpComponent } from './navigratingcomponents/help/help.component';
import { CompanyComponent } from './navigratingcomponents/company/company.component';
import { SigninComponent } from './navigratingcomponents/signin/signin.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { WelcomeComponent } from './welcome/welcome.component';

const routes: Routes = [ 
  {path:'',component:WelcomeComponent},
  {path:'iphone',component:IphoneComponent},
  {path:'android',component:AndriodComponent},
  {path:'help',component:HelpComponent},
  {path:'company',component:CompanyComponent},
  {path:'signin',component:SigninComponent},
  {path:'**',component:PagenotfoundComponent}
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
