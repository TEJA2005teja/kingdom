import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { IphoneComponent } from './iphone/iphone.component';
import { AndriodComponent } from './navigratingcomponents/andriod/andriod.component';
import { CompanyComponent } from './navigratingcomponents/company/company.component';
import { HelpComponent } from './navigratingcomponents/help/help.component';
import { SighinComponent } from './navigratingcomponents/sighin/sighin.component';
import { SigninComponent } from './navigratingcomponents/signin/signin.component';
import { FooterComponent } from './commoncomponents/footer/footer.component';
import { NavbarComponent } from './commoncomponents/navbar/navbar.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { BannerComponent } from './welcome/banner/banner.component';
import { AboutComponent } from './welcome/about/about.component';
import { AndroidUserComponent } from './welcome/android-user/android-user.component';
import { FindComponent } from './welcome/find/find.component';
import { LatestInsightComponent } from './welcome/latest-insight/latest-insight.component';
import { SpywareComponent } from './welcome/spyware/spyware.component';
import { MobilesecurityComponent } from './welcome/mobilesecurity/mobilesecurity.component';

@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
    IphoneComponent,
    AndriodComponent,
    CompanyComponent,
    HelpComponent,
    SighinComponent,
    SigninComponent,
    FooterComponent,
    NavbarComponent,
    PagenotfoundComponent,
    BannerComponent,
    AboutComponent,
    AndroidUserComponent,
    FindComponent,
    LatestInsightComponent,
    SpywareComponent,
    MobilesecurityComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
