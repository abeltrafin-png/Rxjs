import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [CommonModule],
  template: `<p>Selamat datang di halaman utama perusahaan!</p>`
})
export class MainPage {}
