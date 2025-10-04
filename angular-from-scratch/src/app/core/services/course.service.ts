import { Injectable, signal, effect } from '@angular/core';
import { ICourse } from '../interfaces/course.interface';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  // CAMBIA tasks por courses
  courses = signal<ICourse[]>([]);

  constructor() {
    this.loadCoursesFromLocalStorage();
    
    effect(() => {
      localStorage.setItem('edu-utvt-courses', JSON.stringify(this.courses()));
    });
  }

  private loadCoursesFromLocalStorage(): void {
    const stored = localStorage.getItem('edu-utvt-courses');
    if (stored) {
      this.courses.set(JSON.parse(stored));
    }
  }

  addCourse(course: Omit<ICourse, 'id'>): void {
    const newCourse: ICourse = {
      ...course,
      id: Date.now()
    };
    this.courses.update(courses => [...courses, newCourse]);
  }

  updateCourse(updatedCourse: ICourse): void {
    this.courses.update(courses => 
      courses.map(course => 
        course.id === updatedCourse.id ? updatedCourse : course
      )
    );
  }

  deleteCourse(id: number): void {
    this.courses.update(courses => courses.filter(course => course.id !== id));
  }
}