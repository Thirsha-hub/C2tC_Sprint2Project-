import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { StudentsService, Student } from '../services/students.service';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule, 
  ],
  templateUrl: './students.html',
  styleUrls: ['./students.css']
})
export class Students {

  student: Student = {
    name: '',
    college: '',
    roll: 0,
    qualification: '',
    course: '',
    year: 0,
    certificate: '',
    hallTicketNo: 0
  };

  isEdit: boolean = false;

  constructor(private service: StudentsService) {}

  save() {
    if (this.isEdit && this.student.id) {
      this.service.updateStudent(this.student.id, this.student)
        .subscribe(() => {
          alert("Student Updated Successfully");
          this.resetForm();
        });
    } else {
      this.service.addStudent(this.student)
        .subscribe(() => {
          alert("Student Added Successfully");
          this.resetForm();
        });
    }
  }

  resetForm() {
    this.student = {
      name: '',
      college: '',
      roll: 0,
      qualification: '',
      course: '',
      year: 0,
      certificate: '',
      hallTicketNo: 0
    };
    this.isEdit = false;
  }
}