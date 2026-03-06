import { Component, OnInit, ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { StudentsService, Student } from '../services/students.service';
@Component({
  selector: 'app-savedstudents',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule
  ],
  templateUrl: './savedstudents.html',
  styleUrls: ['./savedstudents.css']
})
export class Savedstudents implements OnInit {

  students: any[] = [];

  constructor(
    private studentService: StudentsService,
    private router: Router,
    private cd: ChangeDetectorRef

  ) {}

  ngOnInit(): void {
    console.log("SavedStudents Loaded")
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getStudents().subscribe({
      next: (data: any[]) => {
        console.log("Students loaded:", data);
        this.students = data;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error("Error loading students:", err);
      }
    });
  }

  delete(id?: number): void {
    if (!id) return;

    if (confirm("Are you sure you want to delete this student?")) {
      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          this.loadStudents();
        },
        error: (err) => {
          console.error("Delete error:", err);
        }
      });
    }
  }

  edit(id?: number): void {
    if (!id) return;
    this.router.navigate(['/edit', id]);
  }
}