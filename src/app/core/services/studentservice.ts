import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student.model';
import { Router } from '@angular/router';
import { UpdateStudent } from '../models/update-student.model';
import { CreateStudent } from '../models/CreateStudent.model';
@Injectable({
  providedIn: 'root'
})
export class StudentService {
private apiUrl='https://localhost:7018/api/Students?PageNumber=1&PageSize=12';
private apiUrL='https://localhost:7018/api/Students';

  constructor(private http:HttpClient) {
   }
   getStudents():Observable<Student[]>{
    return this.http.get<Student[]>(this.apiUrl);
   }

   createStudent(student: CreateStudent): Observable<Student> {
   return this.http.post<Student>(this.apiUrL, student);
  }
  updateStudent(
    id:number, student:UpdateStudent):Observable<Student>{
      return this.http.put<Student>(`${this.apiUrL}/${id}`, student);
    }
    getStudentById(id:number):Observable<Student>{
      return this.http.get<Student>(`${this.apiUrL}/${id}`);
    }

    deleteStudent(id:number):Observable<void>{

  return this.http.delete<void>(
    `${this.apiUrL}/${id}`
  );

}
}
