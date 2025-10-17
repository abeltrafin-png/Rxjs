import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../contact.service';
import { Observable } from 'rxjs';
import { Contact } from '../contact.model';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ContactComponent implements OnInit {
  onlineContacts$: Observable<Contact[]>;
  showOnline: boolean | null = null;

  constructor(private contactService: ContactService) {
    this.onlineContacts$ = this.contactService.onlineContacts$;
  }

  ngOnInit(): void {}

  toggleFilter(showOnline: boolean | null) {
    this.showOnline = showOnline;
    this.contactService.setFilter(showOnline);
  }
}
