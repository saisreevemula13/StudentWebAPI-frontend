import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import{OnInit} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';
import { StudentService } from '../../../core/services/studentservice';
import { CreateStudent } from '../../../core/models/CreateStudent.model';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './student-form.component.html',
  styleUrl: './student-form.component.css'
})
export class StudentFormComponent implements OnInit {

  studentForm = new FormGroup({
    name: new FormControl('', [
      Validators.required
    ]),

    age: new FormControl<number | null>(null, [
    Validators.required,
    Validators.min(1)
]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    phoneNumber: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(10),
      Validators.pattern('^[0-9]{10}$')
    ])

  });
  studentId!: number;
isEditMode:boolean=false;
  constructor(
    private router: Router,
    private studentService: StudentService,
    private activatedRoute:ActivatedRoute
  ) {

  }
ngOnInit() : void {
this.studentId=Number (
this.activatedRoute.snapshot.paramMap.get('id')
);
if(this.studentId){
  this.isEditMode=true;
  this.studentService.getStudentById(this.studentId)
  .subscribe({
    next:(response) =>{
      this.studentForm.patchValue(response);
    },
    error:(error)=>{
      console.log(error);
    }
  });
}
}

  navigateBackToStudentList() {

    this.router.navigateByUrl('/students');

  }

 onSubmit() {

  if (this.studentForm.valid) {
  const studentData:CreateStudent = {

  name: this.studentForm.value.name ?? '',

  age: Number(this.studentForm.value.age),

  email: this.studentForm.value.email ?? '',

  phoneNumber: this.studentForm.value.phoneNumber ?? ''

};

    if(this.isEditMode){

      this.studentService
        .updateStudent(
          this.studentId,
          studentData
        )
        .subscribe({

          next:()=>{

            alert('Student Updated Successfully');

            this.router.navigateByUrl('/students');

          }

        });

    }
    else{

      this.studentService
        .createStudent(studentData)
        .subscribe({

          next:()=>{

            alert('Student Created Successfully');

            this.router.navigateByUrl('/students');

          }

        });

    }

  }

}

}