import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-calculator',
  templateUrl: './calculator.component.html',
  styleUrls: ['./calculator.component.scss']
})
export class CalculatorComponent implements OnInit {
  display: string = '';

  addToDisplay(value: string) {
    this.display += value;
  }

  clearDisplay() {
    this.display = '';
  }

  calculate() {
    try {
      // Evaluate the expression in `display`
      this.display = eval(this.display);
    } catch (error) {
      this.display = 'Error';
    }
  }

  ngOnInit(): void {
  }

}
