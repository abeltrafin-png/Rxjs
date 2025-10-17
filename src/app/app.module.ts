import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app';
import { routes } from './app.routes';
import { ProfileCompany } from './profile-company/profile-company';
import { MainPage } from './profile-company/main-page/main-page';
import { Alamat } from './profile-company/alamat/alamat';
import { VisiMisi } from './profile-company/visi-misi/visi-misi';
import { Product } from './profile-company/product/product';
import { Komentar } from './profile-company/komentar/komentar';
import { RectangleCalculatorComponent } from './rectangle-calculator/rectangle-calculator.component';
import { ContactComponent } from './contact/contact.component';

@NgModule({
  declarations: [
    ProfileCompany,
    MainPage,
    Alamat,
    VisiMisi,
    Product,
    Komentar
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    FormsModule,
    ContactComponent,
    RectangleCalculatorComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
