import { Component, OnInit } from '@angular/core';
import { PollService } from '../services/poll.service';
import { Poll } from '../models/poll.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-poll',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './poll.component.html',
  styleUrl: './poll.component.css',
})
export class PollComponent implements OnInit{
  polls : Poll[] = [];

constructor (private pollService : PollService){}

ngOnInit(): void {
  this.loadPolls();
}

loadPolls(){
  this.pollService.getPolls().subscribe({
    next: (data) => {
  console.log("Before assignment:", this.polls.length);

  this.polls = data;

  console.log("After assignment:", this.polls.length);

  setTimeout(() => {
    console.log("One second later:", this.polls.length);
  }, 1000);
},
    error: (error) => {
      console.log("Error fetching polls: ", error)
    } 
  });
}
}
