import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';

import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() getTodoArr!:Array<Itodo>

  @Output() EmitremoveTodo:EventEmitter<string>=new EventEmitter<string>();

   @Output() EmitEditTodo:EventEmitter<Itodo>=new EventEmitter<Itodo>();
  constructor(private _matDialog:MatDialog) { }

  ngOnInit(): void {

  }

  trackbyfun(index:number,todo:Itodo){
    return todo.id;
  }

  onRemove(id:string){
    let config=new MatDialogConfig();
    config.width='300px';
    config.disableClose=true;
    config.data=`Are you sure you want to delete this item?`
    let confirm= this._matDialog.open(GetConfirmationComponent,config);
    confirm.afterClosed().subscribe({
      next:data=>{
        if(data){
          this.EmitremoveTodo.emit(id);
        }
      }
    })
  }


  OnEdit(todo:Itodo){
    this.EmitEditTodo.emit(todo);
  }
}
