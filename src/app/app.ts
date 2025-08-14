import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Footer } from '../components/footer/footer';
import { Header } from '../components/header/header';


import { CommonModule} from '@angular/common';

import { routes } from './app.routes';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    Footer,Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Demo');
}
