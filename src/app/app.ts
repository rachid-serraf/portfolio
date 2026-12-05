import { Component } from '@angular/core';
import { ContactFooter } from './contact-footer/contact-footer';
import { Experience } from './experience/experience';
import { Hero } from './hero/hero';
import { SiteHeader } from './site-header/site-header';
import { Stream } from './stream/stream';
import { Workbench } from './workbench/workbench';

@Component({
  selector: 'app-root',
  imports: [SiteHeader, Hero, Workbench, Stream, Experience, ContactFooter],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
