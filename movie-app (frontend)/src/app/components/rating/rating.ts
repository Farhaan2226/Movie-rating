import { Component,input,output } from '@angular/core';
import {CommonModule} from '@angular/common';


@Component({
  selector: 'app-rating',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rating.html',
  styleUrl: './rating.css',
})
export class Rating {
  rating=input<number>(0);
  ratingChange=output<number>();

  rate(value: number) {
    this.ratingChange.emit(value);
  }

}
