import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { AppFunc } from './app.func';

@Component({
  selector: 'app-calc',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <body>
    
    <div class="container">
      <div class="display">
        <h2>{{func.operator}}</h2>
        <h1>{{func.signal_dis_num()}}</h1>
      </div>

      <div class="buttons">
        <div class="left-gray">
          <button (click)="func.option('%')">%</button>
          <button (click)="func.option('√')">√</button>
          <button (click)="func.ce()">CE</button>
          <button (click)="func.clear()">C</button>
        </div>
      
        <div class="number-buttons">
          <button (click)="func.num_dis(7)">7</button>
          <button (click)="func.num_dis(8)">8</button>
          <button (click)="func.num_dis(9)">9</button>
          <button (click)="func.num_dis(4)">4</button>
          <button (click)="func.num_dis(5)">5</button>
          <button (click)="func.num_dis(6)">6</button>
          <button (click)="func.num_dis(1)">1</button>
          <button (click)="func.num_dis(2)">2</button>
          <button (click)="func.num_dis(3)">3</button>
          <button (click)="func.num_dis(0)">0</button>
          <button (click)="func.dot()">.</button>
          <button (click)="func.option('±')">±</button>
        </div>
        <div class="operator-buttons">
          <button (click)="func.div()">÷</button>
          <button (click)="func.multi()">×</button>
          <button (click)="func.minus()">-</button>
          <button (click)="func.add()">+</button>
        </div>
      </div>
      <div class="equal-button">
        <button (click)="func.equ()">=</button>
      </div>

      <div class="right-gray">
        
      </div>
    </div>
    
  </body>
  `,
  styleUrls: ['./app.css'],
})
export class  AppCalc {
  func = inject(AppFunc);
}