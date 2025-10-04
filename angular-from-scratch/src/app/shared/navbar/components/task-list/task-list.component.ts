import { Component, input, output } from '@angular/core';
import { ITask } from '../../../../core/interfaces';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.html',
})
export class TaskListComponent {
  tasks = input.required<ITask[]>();
  outputTaskId = output<number>();

  deleteTask(id: number) {
    this.outputTaskId.emit(id);
  }
}