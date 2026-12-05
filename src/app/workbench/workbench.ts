import { Component } from '@angular/core';
import { PROJECTS, SERVER, STACK } from '../data';

@Component({
  selector: 'app-workbench',
  imports: [],
  templateUrl: './workbench.html',
  styleUrl: './workbench.css',
})
export class Workbench {
  readonly projects = PROJECTS;
  readonly stack = STACK;
  readonly server = SERVER;
}
