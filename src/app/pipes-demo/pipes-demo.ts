import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  presentDate = new Date();
  time$ = interval(1000).pipe(map(() => new Date()));

  price: number = 20000;
  fruits = ['Apple', 'Orange', 'Grapes', 'Mango', 'Kiwi', 'Pomegranate'];

  decimalNum1: number = 8.7589623;
  decimalNum2: number = 5.43;

  // JsonPipe data
  student = {
    name: 'Kian Charles S. Angeles',
    course: 'BSIT',
    year: 2
  };

  // KeyValuePipe data
  grades = {
    Math: 90,
    English: 88,
    Science: 92
  };

  // PercentPipe data
  completionRate: number = 0.75;
}
