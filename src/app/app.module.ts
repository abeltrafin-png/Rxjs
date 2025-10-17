import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app';
import { routes } from './app.routes';
import { Alamat } from './profile-company/alamat/alamat';
import { VisiMisi } from './profile-company/visi-misi/visi-misi';
import { Product } from './profile-company/product/product';
import { Komentar } from './profile-company/komentar/komentar';
import { RectangleCalculatorComponent } from './rectangle-calculator/rectangle-calculator.component';
import { ContactComponent } from './contact/contact.component';

@NgModule({
  declarations: [
    AppComponent // ✅ hanya yang bukan standalone
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    FormsModule,
    Alamat,         // ✅ pindahkan ke sini jika standalone
    VisiMisi,
    Product,
    Komentar,
    ContactComponent,
    RectangleCalculatorComponent
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
