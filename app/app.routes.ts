import { Routes } from '@angular/router';
import { About } from './about/about';
import { Login } from './login/login';
import { ContactUs } from './contact-us/contact-us';
import { Home } from './home/home';
import { PageNotFound } from './page-not-found/page-not-found';
import { Profile } from './profile/profile';
import { User } from './user/user';

export const routes: Routes = [
    { path: 'about', component: About },
    { path: 'contact', component: ContactUs },
    { path: 'login', component: Login },
    {path:'home',component:Home},
    {path:'user/:id/:name',component:User},
    {path:'profile',component:Profile},
    {path:'**',component:PageNotFound}
];
