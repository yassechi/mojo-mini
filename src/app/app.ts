import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MNavbar } from './shared/navbar/navbar';
import { Sidebar } from "./shared/sidebar/sidebar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MNavbar, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('mojo-mini');
}
