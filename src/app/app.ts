import { Component } from '@angular/core';
import { AppCalc } from './app.calc';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AppCalc],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
