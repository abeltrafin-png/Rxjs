# TODO: Contact List App with RxJs Filtering

## Steps to Complete

- [x] Create contact.model.ts: Define Contact interface with id, nama, online.
- [x] Create contact.service.ts: Service with BehaviorSubject for contacts and filter, combineLatest for online/offline lists.
- [x] Create ContactComponent files:
  - [x] contact.component.ts
  - [x] contact.component.html
  - [x] contact.component.css
  - [x] contact.component.spec.ts
- [x] Update app.module.ts: Add ContactComponent to declarations.
- [x] Update app.routes.ts: Add route for '/contact' pointing to ContactComponent.
- [x] Update app.html: Add navigation link to the contact route.
- [x] Followup: Test the app by running and navigating to /contact, verify filtering works reactively.
