import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, NgIf],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  userDetails: any;
  addDetails(val: NgForm) {
    console.log(val);
    this.userDetails = val.value;
  }
}
