import { Routes } from '@angular/router';
import { ProfileCompany } from './profile-company/profile-company';
import { MainPage } from './profile-company/main-page/main-page';
import { VisiMisi } from './profile-company/visi-misi/visi-misi';
import { Alamat } from './profile-company/alamat/alamat';
import { Product } from './profile-company/product/product';
import { Komentar } from './profile-company/komentar/komentar';

export const routes: Routes = [
    { path: 'profile-company',
       component: ProfileCompany,
        children: [
            { path: '', redirectTo: 'main-page', pathMatch: 'full' },
            {path : 'main-page', component: MainPage},
            {path : 'visi-misi', component: VisiMisi},
            {path : 'alamat', component: Alamat},
            {path : 'product', component: Product},
            {path : 'komentar', component: Komentar},
        ]
    },

    { path: '**', redirectTo: 'profile-company' }
];
