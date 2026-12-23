import { Routes } from '@angular/router';
import { MainContentComponent } from './components/main-content/main-content.component';
import { ImprintComponent } from './components/imprint/imprint.component';
import { PrivacyComponent } from './components/privacy/privacy.component';

export const routes: Routes = [
  { path: '', component: MainContentComponent, title: 'home' },
  { path: 'imprint', component: ImprintComponent, title: 'imprint' },
  { path: 'privacy', component: PrivacyComponent, title: 'privacy' },
  { path: '**', redirectTo: '' }
];
