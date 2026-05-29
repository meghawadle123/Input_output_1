import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istudent } from '../../models/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

  @Input() StdArr!:Array<Istudent>

  @Output() EventRemoveId:EventEmitter<string>=new EventEmitter<string>();

   @Output() EventEdit:EventEmitter<Istudent>=new EventEmitter<Istudent>();
  constructor(private _matDialog:MatDialog) { }

  ngOnInit(): void {

  }

  Onremove(id:string){
    let config=new MatDialogConfig();
    config.width='450px';
    config.disableClose=true;
    config.data=`Are You want to Remove it!!`
    let confirm=this._matDialog.open(GetConfirmationComponent,config);
    confirm.afterClosed().subscribe({
      next:data=>{
        if(data){
          this.EventRemoveId.emit(id)
        }
      }
    })
  }

  OnEdit(Student:Istudent){
    this.EventEdit.emit(Student);
  }

}
