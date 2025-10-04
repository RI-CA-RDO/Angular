import { Component, input, output, effect } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ICourse } from '../../../../core/interfaces/course.interface'

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
   
  `
})
export class CourseFormComponent {
  course = input<ICourse | null>(null);
  onSubmitForm = output<Omit<ICourse, 'id'>>();
  onCancel = output<void>();

  courseForm = new FormGroup({
    name: new FormControl('', Validators.required),
    duration: new FormControl(1, [Validators.required, Validators.min(1)]),
    level: new FormControl('', Validators.required),
    semester: new FormControl(1, [Validators.required, Validators.min(1), Validators.max(8)])
  });

  constructor() {
    effect(() => {
      const currentCourse = this.course();
      if (currentCourse) {
        this.courseForm.patchValue({
          name: currentCourse.name,
          duration: currentCourse.duration,
          level: currentCourse.level,
          semester: currentCourse.semester
        });
      } else {
        this.courseForm.reset({
          name: '',
          duration: 1,
          level: '',
          semester: 1
        });
      }
    });
  }

  onSubmit(): void {
    if (this.courseForm.valid) {
      this.onSubmitForm.emit(this.courseForm.value as Omit<ICourse, 'id'>);
    }
  }
}