import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Contacts } from './pages/contacts/contacts';

export const routes: Routes = [
    {
        path: 'about',
        component: About,
    },
    {
        path: 'contacts',
        component: Contacts,
    },
];
