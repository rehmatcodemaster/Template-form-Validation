import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
    
  users=[
    {
       id:1,
       name:'John Doe',
       age:28,
       email:'rehmat@gmail.com'
    },
      {
       id:2,
       name:'Rehmat Ali',
       age:29,
       email:'asad@gmail.com'
    },
      {
       id:3,
       name:'Sara Khan',
       age:30,
       email:'sara@gmail.com'
    },
      {
       id:4,
       name:'David Smith',
       age:31,
       email:'david@gmail.com'
    },
  ]
    
}
