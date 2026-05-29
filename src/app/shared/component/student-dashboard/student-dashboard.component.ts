import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../models/student';
import { StudentData } from '../../const/student';
import { SnackbarService } from '../../service/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  StdArr:Array<Istudent>=[];

  EditObj!:Istudent
  constructor(private _matsnackbar:SnackbarService) { }

  ngOnInit(): void {
    this.StdArr=StudentData
  }
  OnAdd(student:Istudent){
    this.StdArr.push(student);
    this._matsnackbar.openSnackbar(`The student Data is added Succesfully!!!`)
  }

  OnRemove(id:string){
    let getindex=this.StdArr.findIndex(t=>t.stdid===id);
    this.StdArr.splice(getindex,1);
    this._matsnackbar.openSnackbar('the Student List is Removed Succesfully');
  }
 
  OnEdit(student:Istudent){
    this.EditObj=student
  }
  Onupdate(student:Istudent){
    let getindex=this.StdArr.findIndex(t=>t.stdid===student.stdid);
    this.StdArr[getindex]=student;
    this._matsnackbar.openSnackbar('the Student is Updated Succesfully');
  }

}
