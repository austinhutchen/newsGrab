import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {query} from './query.ts';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,query],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('newsGrab');

}
