import { Component } from '@angular/core';

@Component({
  selector: 'app-site-header',
  imports: [],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeader {
  readonly cv = '/Rachid_SERRAF_Full_Stack_Devloper.pdf';
  readonly link =
    'inline-flex items-center gap-1 px-1 py-1 rounded-sm text-[10px] font-medium uppercase tracking-wider transition-colors hover:bg-lime';
}
