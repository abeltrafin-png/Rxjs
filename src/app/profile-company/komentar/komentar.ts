import { Component } from '@angular/core';

@Component({
  selector: 'app-komentar',
  standalone: false,
  templateUrl: './komentar.html',
  styleUrls: ['./komentar.css']
})
export class Komentar {
  comments = [
    { text: 'Layanan yang sangat baik dan produk berkualitas tinggi. Sangat puas dengan pengalaman berbelanja di sini.', author: 'anaydy_122' },
    { text: 'Rekomendasi untuk semua orang yang mencari solusi teknologi terpercaya.', author: 'bytheway77' },
    { text: 'Pengalaman yang menyenangkan berbelanja di sini. Tim support sangat responsif.', author: 'anonimus_heker' }
  ];

  newComment: string = '';

  addComment() {
    if (this.newComment.trim()) {
      this.comments.push({ text: this.newComment, author: 'Pengguna Baru' });
      this.newComment = '';
    }
  }
}
