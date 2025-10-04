import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';

export interface Task {
  id: number;
  name: string;
}

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.component.html',
  styleUrl: './task.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskComponent {
messageError() {
throw new Error('Method not implemented.');
}
  text_field = signal('');
  errorMessage = signal('');
  outputTask = output<Task>();

  resetTask() {
    this.text_field.set('');
    this.errorMessage.set('');
  }

  addTask() {
    if (!this.text_field().trim()) {
      this.errorMessage.set('The task name is required');
      return;
    }

    const newTask: Task = {
      id: Math.floor(Math.random() * 10000),
      name: this.text_field()
    };

    this.outputTask.emit(newTask);
    this.resetTask();
  }
}