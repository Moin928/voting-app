import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PollService } from '../services/poll.service';
import { Poll } from '../models/poll.model';

@Component({
  selector: 'app-poll',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './poll.component.html',
  styleUrl: './poll.component.css'
})
export class PollComponent implements OnInit {

  newPoll: Poll = this.createEmptyPoll();

  polls: Poll[] = [];

  isCreating = false;

  constructor(
    private pollService: PollService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadPolls();
  }

  loadPolls(): void {
    this.pollService.getPolls().subscribe({
      next: (data) => {
        this.polls = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error fetching polls:', error);
      }
    });
  }

  createPoll(): void {

    if (!this.isPollValid()) {
      return;
    }

    this.isCreating = true;

    this.pollService.createPoll(this.newPoll).subscribe({
      next: (createdPoll) => {

        this.polls.push(createdPoll);

        this.resetPoll();

        this.isCreating = false;

        this.cdr.detectChanges();
      },

      error: (error) => {

        this.isCreating = false;

        console.error('Error creating poll:', error);
      }
    });
  }

  vote(pollId: number, optionIndex: number): void {

    this.pollService.vote(pollId, optionIndex).subscribe({

      next: () => {

        const poll = this.polls.find(p => p.id === pollId);

        if (!poll) {
          return;
        }

        poll.options[optionIndex].voteCount++;

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Error voting:', error);
      }

    });
  }

  addOption(): void {

    this.newPoll.options.push({
      optionText: '',
      voteCount: 0
    });

  }

  confirmRemoveOption(index: number): void {

    if (confirm('Remove this option?')) {
      this.newPoll.options.splice(index, 1);
    }

  }

  resetPoll(): void {
    this.newPoll = this.createEmptyPoll();
  }

  isPollValid(): boolean {

    if (!this.newPoll.question.trim()) {
      return false;
    }

    if (this.newPoll.options.length < 2) {
      return false;
    }

    const seen = new Set<string>();

    for (const option of this.newPoll.options) {

      const text = option.optionText.trim();

      if (!text) {
        return false;
      }

      if (seen.has(text.toLowerCase())) {
        return false;
      }

      seen.add(text.toLowerCase());

    }

    return true;
  }

  private createEmptyPoll(): Poll {

    return {
      question: '',
      options: [
        {
          optionText: '',
          voteCount: 0
        },
        {
          optionText: '',
          voteCount: 0
        }
      ]
    };

  }

  trackByIndex(index: number): number {
    return index;
  }

}