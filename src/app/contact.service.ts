import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { Contact } from './contact.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private contactsSubject = new BehaviorSubject<Contact[]>([
    { id: 1, nama: 'Alice', online: true },
    { id: 2, nama: 'Bob', online: false },
    { id: 3, nama: 'Charlie', online: true },
    { id: 4, nama: 'Diana', online: false },
    { id: 5, nama: 'Eve', online: true }
  ]);
  private filterSubject = new BehaviorSubject<boolean | null>(null); // null for all, true for online, false for offline

  contacts$ = this.contactsSubject.asObservable();
  filter$ = this.filterSubject.asObservable();

  onlineContacts$ = combineLatest([this.contacts$, this.filter$]).pipe(
    map(([contacts, filter]) => {
      if (filter === null) return contacts;
      return filter ? contacts.filter(c => c.online) : contacts.filter(c => !c.online);
    })
  );

  setFilter(showOnline: boolean | null) {
    this.filterSubject.next(showOnline);
  }

  addContact(contact: Contact) {
    const currentContacts = this.contactsSubject.value;
    this.contactsSubject.next([...currentContacts, contact]);
  }

  updateContactStatus(id: number, online: boolean) {
    const currentContacts = this.contactsSubject.value;
    const updatedContacts = currentContacts.map(c => c.id === id ? { ...c, online } : c);
    this.contactsSubject.next(updatedContacts);
  }
}
