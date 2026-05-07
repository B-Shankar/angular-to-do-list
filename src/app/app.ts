import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  tasks = signal([
    { id: 0, title: "Team Lunch", completed: false }
  ]);

  title = signal('');

  addTask() {

    if (!this.title()) {
      return;
    }
    this.tasks.set(
      [...this.tasks(),
      {
        id: this.tasks().length,
        title: this.title(),
        completed: false
      }
      ]
    );
    this.title.set('');
  }

  deleteTask(id: number) {
    this.tasks.set(this.tasks().filter(task => task.id !== id));
  }
}
