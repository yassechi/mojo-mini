import { Component } from '@angular/core';
import { DrawerModule } from 'primeng/drawer';
import { Button } from "primeng/button";
import { RouterLink } from "@angular/router";
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [DrawerModule, RouterLink],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  visible = false;
}
