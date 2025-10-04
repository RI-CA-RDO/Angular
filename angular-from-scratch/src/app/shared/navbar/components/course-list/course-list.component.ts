import { Component, input, output } from '@angular/core';
import { ICourse } from '../../../../core/interfaces/course.interface';

@Component({
  selector: 'app-course-list',
  standalone: true,
  template: `
    
  `
})
export class CourseListComponent {
  courses = input.required<ICourse[]>();
  onEdit = output<ICourse>();
  onDelete = output<number>();
}