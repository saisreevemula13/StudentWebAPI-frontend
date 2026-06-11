import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Student } from '../../../core/models/student.model';
import { StudentService} from '../../../core/services/studentservice';
@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [RouterLink,CommonModule],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent {

students:Student[]=[];

constructor(private studentService:StudentService){

}
ngOnInit():void{
  this.getStudents();
}

getStudents(){
  this.studentService.getStudents()
  .subscribe(response=>{
    console.log(response);
    this.students=response;
  });
}
deleteStudent(id:number){

  this.studentService
    .deleteStudent(id)
    .subscribe({

      next:()=>{

        alert('Student Deleted Successfully');

        this.studentService.getStudents();

      },

      error:(error)=>{

        console.log(error);

      }

    });

}
}
